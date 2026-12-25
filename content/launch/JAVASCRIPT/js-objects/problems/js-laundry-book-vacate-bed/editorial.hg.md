## Samasya

**Gaye hue bed aur sirf ginti ka wait kar rahe bed ko alag kaise rakho?**

```text
Input       Output
5           waiting
list 4      6
ask 4       gone
count 4 6   beds 1
ask 4
ask 9
```

Bed 4 bina ginti ke maujood hai, isliye waiting, aur baad mein 6 dikhata hai. Bed 9 key hi nahi, isliye gone. Ek key bachti hai.

## Samasya samjho

- Gayab key aur waiting bed dono padhne par `undefined` dete hain.
- Aakhri line keys ginti hai, isliye hataya bed sach mein hatna chahiye.

> **Note:** `0` kapde asli ginti hai, aur dobara list karne se wo mitni nahi chahiye.

## Hal tak pahuncho

### Example 1: ek busy bed

Bed 2 list karo: book `{ 2: undefined }` hai, aur `2 in book` true. 3 kapde count karo, phir dobara list karo: kuch nahi badalta. Ab `delete` se use jaane do: `2 in book` false aur koi key nahi. `book[2] = undefined` likhte to key bani rehti.

**Kyun ye example?** isme `undefined` hone ke dono tareeke dikhte hain.

### Brute force

Values ke saath listed beds ka alag array rakho aur har baar usme dhoondho. Answers sahi aate hain par ek hi baat do jagah rehti hai, aur har search list jitni lambi hoti hai.

### Optimal

Object apni keys pehle se jaanta hai. `bed in book` maujoodgi batata hai, `delete` use khatam karta hai, aur uske baad hi value dekhi jaati hai: `undefined` matlab waiting, warna ginti.

## Code likho

Input padho, `runLaundry` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(beds) hai.

Aam galti: gone ke liye `book[bed] === undefined` check karna, ya `!book[bed]`, jo `0` ko bhi pakad leta hai.

**Key ke liye `in` poochho aur value ke liye `===`.**
