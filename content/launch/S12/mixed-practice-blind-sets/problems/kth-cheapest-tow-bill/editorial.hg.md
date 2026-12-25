## Samasya

**Saare padosi barges ke groups par length guna total wazan ki `k`-vi sabse chhoti value batao.**

```text
Input   Output
3 4     6
3 1 2
```

`3 1 2` ke chhe bills sorted 1, 2, 3, 6, 8, 18 hain, aur chautha 6 hai.

## Samasya samjho

- Har group ki ek entry, to barabar bills kai baar ginte hain.
- Saare wazan positive hain, to kisi group ke andar wala group sasta hota hai.
- List me karib 1.8 billion entries ho sakti hain.

> **Note:** Bill sirf sum nahi: halki barges ka lamba group ek bhaari barge se mehenga ho sakta hai.

## Hal tak pahuncho

### Example 1: limit ke neeche ginna

Wazan `2 1` aur limit 5 lo. Pehli barge par khatam hone wala group 2 ka hai. Doosri par uska apna bill 1 hai, aur pair ka 2 guna 3, yaani 6. To do bills 5 se zyada nahi hain.

**Kyun ye example?** Limit ke neeche ginna list banane se bahut aasaan hai, aur binary search ko bas yahi chahiye.

### Brute force

Saare `n(n+1)/2` bills banao aur sort karo. 60000 barges par ye billions numbers hain, time aur memory dono zyada.

### Optimal

`count(X)` un bills ki ginti hai jo `X` se zyada nahi. Jawab sabse chhota `X` hai jiska `count(X)` kam se kam `k` ho. Tay right end ke liye left end right jaate hi bill ghatata hai, to achhe left ends end me ek block banate hain. Right end aage badhne par har bill badhta hai, to left boundary kabhi peeche nahi jaati. Isse `count(X)` ek pass me milta hai, aur `X` par binary search ko karib 46 pass chahiye.

## Code likho

Input padho, `kthBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-cheapest-tow-bill-run]]

Time complexity O(n log(answer)) hai aur extra space O(n) hai.

Aam galti: length aur wazan ko 32 bits me guna karna, ya search ko total wazan par rok dena.

**K-vi value ke liye gino kitne X se zyada nahi, aur X search karo.**
