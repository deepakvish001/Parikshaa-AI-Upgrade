## Samasya

**Kabhi use na hui seats ko use karke chhodi gayi seats se alag kaise karein?**

```text
Input    Output
2 2      none
b 1 20   0 2 35
b 2 15   2
```

Pehle sample mein dono seats par fare rakha hai, isliye never list khali hai aur `none` print hota hai.

## Samasya samjho

- `new Array(n)` ki length `n` hai par koi element nahi.
- `undefined` rakhne se element ban jaata hai; hole mein element nahi hota.
- `0` fare wala bhi asli passenger hai.

> **Note:** gayab element ko hole kehte hain.

## Hal tak pahuncho

### Example 1: rakhe undefined ke bagal mein hole

Maano `seats = new Array(3)`, phir `seats[0] = 0` aur `seats[1] = undefined`. Loop index `0` padhta hai: array mein hai aur number hai, to fare `0` wala ek rider. Index `1` array mein hai aur `undefined` rakhta hai: khali hui. Index `2` array mein nahi: kabhi use nahi hui, seat number `3`.

**Kyun ye example?** teeno states ek ek baar aati hain, aur unme se do falsy padhti hain.

### Brute force

`Object.keys(seats)` ko set mein daalo aur `1` se `n` tak har number check karo. Ye bhi `O(n)` hai aur sahi hai.

### Optimal

`seats[i]` padhne par hole aur rakhe `undefined` dono mein `undefined` milta hai, isliye pehle `i in seats` poochho. Ye tabhi true hota hai jab element maujood ho. `length` tak seedha `for` loop har index par jaata hai, jabki `forEach`, `map` aur `filter` holes ke upar se kood jaate hain, isliye unhe list nahi kar sakte. Hole check ke baad `=== undefined` se compare karo, truthiness se kabhi nahi, kyunki fare `0` ho sakta hai.

## Code likho

Input padho, `seatReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: khali seats `forEach` se dhoondhna, jo hole kabhi dekhta hi nahi.

**`length` holes ko ginta hai, callback methods un par nahi jaate, aur `in` unhe pakadta hai.**
