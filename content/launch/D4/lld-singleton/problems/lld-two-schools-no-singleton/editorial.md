## Problem

**Replace the global book by a book that each school makes and passes to its own desks.**

```text
Input                  Output
8                      1
school north 100       2
admit north asha       0
admit north ravi       1
admit north asha       0
pay north 1 asha 40    asha ravi
pay north 1 ravi 500   160
owing north
total north
```

With one school the old code would say the same. The changed code has to keep this behaviour and be free of the only book.

## Understand The Problem

- "One for all desks of a school" is a true rule. "One in the whole program" was only a convenience.
- Rolls, receipts and dues belong to the school, so they are in the book. The money taken belongs to a desk.
- The constructor now says openly what a desk needs.

> **Note:** Handing an object what it needs is called dependency injection.

## Coming Up With The Solution

### Example 1: two hostels under one warden

Hostel `ganga` has fee 0, `yamuna` fee 20. Tara is admitted to ganga with roll 1 and moves: ganga is empty, and in yamuna she has roll 1 and owes 20. Moving back is refused until she has paid.

**Why this example?** The same name lives in two books one after the other, so any shared state shows.

### Brute force

Keep `getInstance()` and put the school's name before every key. Each method then needs one more argument, and the first that forgets it writes into the wrong school.

### Optimal

Remove `getInstance()` and follow the errors: each class uses the book from its constructor. `School` is the one place that makes a book and builds everything around it. Two schools are then two objects and need no new rule. `transfer` asks both books first, and only then takes the student out of one and into the other.

```text
  School "north"                     School "south"
  makes one Book, passes it on       makes its own Book
    |                                  |
    +--> Admissions(book, fee) --+     +--> Admissions --+
    +--> FeeDesk(book)  0..* ----+     +--> FeeDesk -----+
    +--> Report(book) -----------+     +--> Report ------+
                                 |                       |
                                 v                       v
                               Book                    Book
                       dues, rolls, receipts   dues, rolls, receipts

  north.transfer(name, south): out of one Book, into the other
```

## Writing The Solution

Make one `School`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command, O(n) for a report and the extra space is O(n) for n students.

Common mistake: Passing the book everywhere while `School` still takes it from a global. The constructors look clean, and both schools write in one book.

**Let one place make the shared object, and let everybody else be given it.**
