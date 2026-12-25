## Samasya

**Har mark usi student ke best mark se kitna neeche hai?**

```text
Input   Output
1       50 0
2 2     0 50
40 90
90 40
```

Dono rows ka best mark 90 hai, isliye gaps 50 aur 0 hain, usi order mein jisme marks aaye the.

## Samasya samjho

- Har row ek student hai aur har column ek test.
- Answer ki shape table jaisi hi hai, aur har row mein kam se kam ek zero hota hai.

> **Note:** "best" matlab sirf usi row ka best; tez classmate se kuch nahi badalta.

## Hal tak pahuncho

### Example 1: do chhoti rows

Rows `[2, 7]` aur `[5, 1]` lo. Row maxima 7 aur 5 hain. Column ki tarah rakhne par ye `[[7], [5]]` dikhte hain. Table subtract karte waqt 7 pehli row par aur 5 doosri row par phail jaata hai, to `[5, 0]` aur `[0, 4]` milta hai.

**Kyun ye example?** dono rows ke best alag hain, isliye poori table ke liye ek number yahan galat hota.

### Brute force

Students par loop chalao, doosre loop se row ka sabse bada mark dhoondho, phir ek ek mark subtract karo. Ye sahi hai, par Python mein likha double loop hai, jo badi tables par slow aur padhne mein lamba hai.

### Optimal

`marks.max(axis=1)` har row ka ek maximum deta hai, shape `(s,)` ke saath. Subtract karte waqt ye shape columns se match hoti hai, rows se nahi. `keepdims=True` lagane par shape `(s, 1)` yaani column milta hai, aur broadcasting har value ko uski apni row mein dohrata hai. Ek line poori table kar deti hai.

## Code likho

Input padho, `gap_to_best` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s * k) hai aur extra space O(s * k) hai.

Aam galti: `keepdims` chhod dena. Square table par ye bina error ke chalta hai aur chupchaap galat numbers deta hai, aur doosri shapes par fail ho jaata hai.

**Jis axis ko collapse karte ho uska naam do, aur wapas broadcast karna ho to uski dimension rakho.**
