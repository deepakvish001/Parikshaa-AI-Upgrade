## Samasya

**Do settings ko alag batane wali sabse chhoti rows ki lengths jodo, aur wo pairs gino jinhe koi row alag nahi batati.**

```text
Input       Output
5 2         10 0
0 0 0 0 1
2 1
3 1
4 1
5 1
5 5
```

Shuru me 6 pairs ke lamps same hain. Ek patti ke baad unme se 3 ab bhi ek jaise hain, do ke baad 1, teen ke baad koi nahi. 6 + 3 + 1 = 10.

## Samasya samjho

- Jis pair ke lamps alag hain uska cost 0 hai.
- Dono machines ko pattiyon ki same row milti hai.
- `go[s][j]` khud `s` ho sakta hai.

> **Note:** Jab ek round koi group na tode, to aage ka koi round bhi nahi todega.

## Hal tak pahuncho

### Example 1: ek line me teen settings

Lamps 0, 0, 1 aur ek leaf type jisme 1 se 2, 2 se 3, 3 se 3. Round 0 me groups {1, 2} aur {3} hain, to 1 pair. Round 1 me setting 2 {3} me jaati hai par 1 {1, 2} me, to wo toot jaate hain. Sum 1 hai.

**Kyun ye example?** Isse dikhta hai ki ek round matlab ek aur patti.

### Brute force

Ek million pairs ko 1000 baar tak sudharna ek billion ya usse zyada steps hai.

### Optimal

Do settings zyada se zyada `t + 1` pattiyon ke liye tab ek jaisi hain jab wo `t` ke liye ek jaisi hain aur har leaf type unhe `t` ke liye ek jaisi settings par le jaata hai. To round `t` ke groups se round `t + 1` ke groups `O(n · m)` me bante hain. Cost `c` wala pair `c` rounds me saath hai, to costs ka sum saath bache pairs ka jod hai, un pairs ko hata kar jo kabhi nahi tootte. Rounds zyada se zyada `n` hain.

## Code likho

Input padho, `tellApart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-sorter-settings-told-apart-run]]

Time complexity O(n^2 · m) hai aur extra space O(n · m) hai.

Aam galti: kuch hi rounds ke baad ruk jaana. Settings ki lambi line me har round sirf ek setting alag karta hai.

**Groups todna saare pairs ka jawab deta hai, pairs ko chhue bina.**
