## Problem

**There are 2 stacks, one of amounts and one of item names. Run `q` operations (`pushn x`, `pushw s`, `popn`, `popw`, `sizes`) and print a line for every pop and every `sizes`. A pop on an empty stack prints `EMPTY`.**

```
Input:
9
pushn 120
pushw chai
pushn -35
pushw biscuit
popw
popn
sizes
popn
popn

Output:
biscuit
-35
1 1
120
EMPTY
```

After the 4 pushes, the amount stack holds 120 and −35, and the name stack holds chai and biscuit. `popw` takes the last name, biscuit. `popn` takes the last amount, −35. Now each stack has 1 item, so `sizes` prints `1 1`. The next `popn` takes 120, and the last `popn` finds nothing and prints `EMPTY`.

## Understand The Problem

Let's not jump to code. This problem looks like a warm-up, and that is exactly why people make small mistakes in it. Let's read slowly and ask questions first.

> **Note:** In an interview, the first question about any stack or queue task is "what happens when I pop from an empty one?" Here the answer is in the statement: print `EMPTY` and change nothing. Many bugs in this problem live in that one case.

Break the statement into parts:

- **There are 2 stacks, and they never mix.** An amount never goes on the name stack, and `popn` never takes a name.
- **Each stack is last in, first out.** The item pushed last is the first one popped. That is what "stack" means.
- **A pop on an empty stack prints `EMPTY`.** It is not an error, and the program must keep going.
- **`sizes` prints 2 numbers.** First the amounts, then the names.
- **Only 3 operations print.** `pushn` and `pushw` print nothing.

The shape of the solution, before we know it:

```
make an amount stack and a name stack
for each operation: push, pop or count on the right stack
print the collected lines
```

### Questions about the input

- How many operations? **From 1 to 10^5.**
- How big is an amount? **From −10^9 to 10^9.** A 32-bit `int` goes up to 2147483647, which is about 2.1 · 10^9, so an `int` is enough.
- What is a name? **1 to 10 lowercase letters.** No spaces, so each line splits cleanly into an operation and at most 1 value.
- Can a name be a word like `popn` or `empty`? **Yes.** After `pushw`, the word is always a name. We decide what a line means by its first word only.
- Can a pop come before any push? **Yes.** The second sample starts with 2 pops.

### Questions about the output

- How many lines? **One for every `popn`, `popw` and `sizes`.** At least 1 operation prints, so the output is never empty.
- Is `EMPTY` the same as the name `empty`? **No.** `EMPTY` is in capital letters and means "nothing to pop". The name `empty` is lowercase and is printed as it is.

Now we know the task. It is really about writing 1 stack and using it for 2 types. Let's find the solution.

## Coming Up With The Solution

Let's run a few small cases by hand. For each one we write the 2 stacks from bottom to top.

**Example 1:** the first sample. After the 4 pushes: amounts `[120, -35]`, names `[chai, biscuit]`. The output is `biscuit`, `-35`, `1 1`, `120`, `EMPTY`.

**Why this example?** It uses every operation, and it shows that the 2 stacks keep their own order. The last item pushed overall was a name, but `popn` still takes the last **amount**.

**Example 2:** `popw`, `popn`, `pushw sugar`, `pushw rice`, `popw`, `sizes` → `EMPTY`, `EMPTY`, `rice`, `0 1`.

**Why this example?** It starts with pops on empty stacks. A program that pops without checking first will crash on line 1 of the operations.

**Example 3:** `pushn 1`, `pushw a`, `pushn 2`, `popw`, `popn` → `a`, `2`.

**Why this example?** The kinds are interleaved. On 1 shared stack the top would be 2, so `popw` would print 2. Separate stacks print `a`.

**Example 4:** `pushw popn`, then `popw` → `popn`.

**Why this example?** A name may look like an operation. A program that reads the input word by word and treats every word as a possible operation gets lost here. We read a whole line and look only at its first word.

Let's walk Example 1 slowly. We write the top of each stack on the right.

- `pushn 120`: amounts `[120]`, names `[]`.
- `pushw chai`: amounts `[120]`, names `[chai]`.
- `pushn -35`: amounts `[120, -35]`, names `[chai]`.
- `pushw biscuit`: amounts `[120, -35]`, names `[chai, biscuit]`.
- `popw`: print `biscuit`. Names `[chai]`.
- `popn`: print `-35`. Amounts `[120]`.
- `sizes`: 1 amount and 1 name. Print `1 1`.
- `popn`: print `120`. Amounts `[]`.
- `popn`: the amount stack is empty. Print `EMPTY`.

That matches the expected output.

Observations:

- Both stacks do the same 4 things: push, pop, "am I empty?" and "how many items?".
- The code for those 4 things does not care what an item is. Popping a number and popping a word are the same steps.
- Only the **type** of the items differs: a whole number in one stack, a piece of text in the other.

That last point is the lesson of this chapter. We could write an `IntStack` and a `StringStack` with the same code 2 times. But then every fix has to be made 2 times, and one day only one copy gets it. A better way is to write the stack once and leave the item type open: **a stack of T**, where T is filled in later. C++ calls this a **template**, and Java calls it a **generic** class.

Now the tempting wrong turn. "Why have 2 stacks at all? Let's push everything on 1 stack and pop from it." It saves code. **But this gives the wrong answer!** Look at Example 3. The single stack would be `[1, a, 2]`. `popw` takes the top, which is the amount 2, and prints `2` instead of `a`. Then `popn` takes `a`, a name. The statement says the 2 stacks never mix, and a shared stack mixes them as soon as the kinds take turns. The right idea is 1 **class** and 2 **objects**: the code is shared, the data is not.

### Brute force

The simplest correct stack is a list where we build a new list on every change. To pop, copy every item except the last one into a new list. Another plain way keeps the top at index 0: to push, shift every item 1 place to the right and put the new item in front; to pop, take the front item and shift the rest 1 place left.

```
push(x):  move items[size-1] .. items[0] one place right; items[0] = x
pop():    top = items[0]; move items[1] .. items[size-1] one place left
```

Both are clearly correct. Both are slow, because 1 push or pop touches every item in the stack.

How slow? Take 5 · 10^4 pushes followed by 5 · 10^4 pops. The pushes cost 1 + 2 + ... + 5 · 10^4 moves, which is about (5 · 10^4)^2 / 2 = 1.25 · 10^9. The pops cost the same again. That is about 2.5 · 10^9 moves in all. Even in C++ that is far over 1 second, and in Python it takes minutes.

> **Note:** A stack should touch only its top. If your push or pop has a loop over the items, it is O(size) per operation and O(q^2) in all. Keep the top at the **end** of the array, where adding and removing cost nothing.

We still keep the brute force. It is short and plainly right, so it checks the fast solution on small tests.

### Optimal

**The stack itself.** Keep the items in a growing array and treat its end as the top. Push adds at the end. Pop removes from the end. Both take O(1) time, because no other item moves. `vector` in C++ and `ArrayList` in Java grow by doubling their capacity when they are full. A doubling copies all the items, but it happens so rarely that the average cost per push stays O(1). For 10^5 pushes the copies add up to less than 2 · 10^5 moves.

**The C++ template.** We write the class once, with the item type as a parameter `T`:

```cpp
template <typename T>
class Stack {
    vector<T> items;
public:
    void push(const T& item) { items.push_back(item); }
    T pop() { T top = items.back(); items.pop_back(); return top; }
    bool empty() const { return items.empty(); }
    size_t size() const { return items.size(); }
};

Stack<int> nums;
Stack<string> words;
```

Read `template <typename T>` as "for any type T, here is a stack". When the compiler sees `Stack<int>`, it writes a copy of the class with `int` in place of `T`. When it sees `Stack<string>`, it writes another copy with `string`. So we write the code once, but the program gets 2 real classes, each as fast as a hand-written one. A `Stack<int>` keeps plain `int` values side by side inside its vector, 4 bytes each.

The types are checked when the program is compiled. `nums.push("chai")` does not compile, because `"chai"` is not an `int`. The compiler stops the exact mixing that the shared-stack idea caused.

One more C++ detail: `items.back()` on an empty vector is **undefined behaviour**. The program may print garbage, crash, or seem to work. So `pop()` may only be called when the stack is not empty, and the caller checks `empty()` first and prints `EMPTY` itself.

**The Java generic class.** Java writes it almost the same way:

```java
static class Stack<T> {
    private final ArrayList<T> items = new ArrayList<>();
    void push(T item) { items.add(item); }
    T pop() { return items.remove(items.size() - 1); }
    boolean isEmpty() { return items.isEmpty(); }
    int size() { return items.size(); }
}

Stack<Integer> nums = new Stack<>();
Stack<String> words = new Stack<>();
```

There are 2 big differences from C++.

First, **`T` must be an object type.** `Stack<int>` does not compile in Java. We write `Stack<Integer>`, and Java converts between `int` and `Integer` for us. `nums.push(x)` with an `int x` quietly becomes `nums.push(Integer.valueOf(x))`. This is **autoboxing**: the number is put in a small box, an object on the heap. Taking it out again is **unboxing**.

Second, Java makes only 1 class for all the `T`s. Inside the class, `T` is treated as `Object`; this is called **type erasure**. One effect: `new T[n]` is not allowed, because at run time the class does not know what `T` is. That is why our class stores the items in an `ArrayList<T>` and not in an array.

Is the boxing a problem here? Each `Integer` is an object of about 16 bytes, plus a 4-byte reference in the list. For 10^5 amounts that is about 2 MB, far below the limit, and boxing 10^5 values takes a few milliseconds. So the generic class is the right choice here: 1 class, 2 uses, no copied code. If there were 10^7 numbers, the boxes would cost hundreds of megabytes, and a plain `int[]` would be the deliberate choice. That trade-off is the subject of another problem in this chapter.

**The null trap.** A common way to write `pop()` is "return the top, or `null` if the stack is empty". For `Stack<String>` that works: the caller checks `if (s == null)` and prints `EMPTY`. Then the same programmer writes this for the amounts:

```java
int x = nums.pop();      // pop() returned null on an empty stack
out.append(x);
```

`nums.pop()` returns an `Integer`. Storing it in an `int` unboxes it, which means calling `intValue()` on it. When the result is `null`, there is no object to call it on, and Java throws a `NullPointerException`. The program stops on the first `popn` that finds the amount stack empty, which is already the last line of sample 1.

> **Note:** In Java, `int x = someInteger;` hides a method call. If `someInteger` can be `null`, this line can crash. Check for empty **before** you pop, and print `EMPTY` from the caller, as our reference does.

A second Java trap waits for anyone who compares 2 popped amounts with `==`. On 2 `Integer` objects, `==` asks "is it the same box?", not "is it the same number?". Java keeps ready-made boxes for the values from −128 to 127, so `==` happens to work for small numbers and fails for 128. Our problem never compares amounts, but if you ever need to, use `.equals()` or unbox to `int` first.

**Python, JavaScript and C.** Python lists and JavaScript arrays can hold any value, so 1 plain `Stack` class already works for both kinds: there is no `T` to write. C has neither templates nor generics. The C reference keeps 2 separate arrays, an `int` array for the amounts and a `char` array of names, each with its own top index. That is the "same code 2 times" that templates save us from, kept small.

**Reading the input.** Each line is 1 operation. In C++, `cin >> op` reads the operation and, only for a push, `cin >> x` or `cin >> s` reads the value. A name like `popn` is then read as a value, never as an operation, because we only read a value right after `pushn` or `pushw`. The Java reference reads whole lines with `BufferedReader` and splits each line at its first space.

## Writing The Solution

If the class is clear, the code is short. Sanity checks first:

- Is there **1 stack class** and **2 objects** of it, one per kind?
- Do push and pop work at the **end** of the array, so each is O(1)?
- Is `empty()` checked **before** every pop, with `EMPTY` printed by the caller?
- In Java, does the code avoid storing a possibly `null` `Integer` in an `int`?
- Does `sizes` print the amounts **first**, then the names?
- Is the output built in one string and printed once? There can be 10^5 lines.

[[code-tabs]]

The C++ and Java references match line by line: read the operation, then push, pop or count on the right stack. In the Java code, `String.valueOf(nums.pop())` turns the boxed `Integer` into text without ever storing it in an `int`. The pop is only reached when the stack is not empty, so it never returns anything strange.

> **Note:** A template or generic class is checked for each use. `Stack<int>` in C++ and `Stack<Integer>` in Java only accept whole numbers, and `Stack<string>` / `Stack<String>` only accept text. The type system keeps the 2 stacks apart for free.

## Testing / Reflection

Let's run the code on 7 operations: `pushn 250`, `pushw atta`, `pushn -40`, `popn`, `popw`, `popw`, `sizes`. We watch both stacks and the lines printed.

[[visual:two-stacks-dry-run]]

The amount stack grows to `[250, -40]` and the name stack to `[atta]`. `popn` prints −40, the top amount, even though atta was pushed before it. `popw` prints atta. The second `popw` finds the name stack empty and prints `EMPTY`. `sizes` prints `1 0`: 250 is still there, and no names are left.

**Time complexity:** O(1) per operation (on average, counting the rare doublings), so O(q) in all, about 10^5 steps.

**Space complexity:** O(q) for the stacks and the output.

Interesting observations:

- **1 class, 2 objects.** The code is shared and the data is not. That is the whole design.
- **A template is a recipe, not a class.** C++ makes a real class from it for each type you use. Java makes 1 class and checks the types when compiling.
- **Boxing has a price.** Here it is a few megabytes, so we pay it and keep the code simple. At 10^7 numbers we would not.

How we tested it:

- The brute force, a stack that copies itself on every pop, checked every small test.
- Tests that start with pops, and tests where 1 stack runs out while the other still has items, catch a pop without an empty check, including the `null` unboxing crash in Java.
- Tests that interleave amounts and names catch 1 shared stack.
- Names such as `empty`, `sizes` and `popn` check that a name is never read as an operation.
- Large tests with 5 · 10^4 pushes and then 5 · 10^4 pops catch a stack that shifts its items.

Common mistakes:

- Popping without checking for empty.
- Returning `null` from `pop()` and storing it in an `int`.
- 1 shared stack for both kinds.
- Printing `sizes` as names first, then amounts.
- Keeping the top at index 0.

Related problems in this chapter: `bigger-of-two-any` (a template function that works for any type with `<`) and `same-number-check` (the `Integer == Integer` trap in full).

Interview follow-ups:

- **Add `peekn`, which prints the top amount without removing it.** Add `T top() const` to the class. Every stack type gets it at once; that is the payoff of writing the class once.
- **Add a third stack of (amount, name) pairs.** In C++ use `Stack<pair<int, string>>`; in Java make a small record and use `Stack<Bill>`. No change to the class.
- **What if `pop()` must report "empty" by itself?** In C++, return `optional<T>`. In Java, return `Optional<T>` or throw an exception. Both force the caller to handle the empty case, instead of a silent `null`.
- **What if there were 10^7 amounts in Java?** Then write a small `IntStack` over an `int[]`, and accept 1 copy of the logic, because the boxes would not fit in memory.

**Revision card:** 1 generic `Stack<T>` (template in C++, generic class in Java), 2 objects; push and pop at the end in O(1); check empty before popping; never unbox a `null`.

**Write the logic once and let the type be a parameter. Then 2 stacks cost no more code than 1, and the compiler keeps them apart.**
