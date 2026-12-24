## Samasya

**Aisa store banao jo har book code ki ek fine rakhe, put, get aur remove ke saath.**

```text
Input       Output
6           -1
put 12 40   -1
put -7 15   40
put 12 55   15
get -7      55
remove 12   -1
get 12
```

Code 12 aur -7 naye hain, to dono calls -1 lautati hain. Code 12 ke liye 55 save karne par purani 40 milti hai. Code 12 hatane par 55, aur dobara poochhne par -1.

## Samasya samjho

- Har code ki zyada se zyada ek fine hai.
- `put` pehle wali value lautata hai, to naye code par `-1`.
- Fine `0` asli fine hai, gayab nahi.

> **Note:** Likhne se pehle contract bol do: code na ho to har call kya lautati hai.

## Hal tak pahuncho

### Example 1: ek chain me do codes

4 lists lo. Maano codes 5 aur 9 dono list 1 me jaate hain. 5 ki fine 2 aur 9 ki fine 6 save karne par us list me do pairs hain. 9 poochhne par list me chalte hain, 5 chhodte hain aur 6 milta hai. 5 hatane par sirf 9 ka pair bachta hai.

**Kyun ye example?** Ek list me do codes aana normal hai. Jo store har jagah sirf ek pair rakhta hai, wo yahan data kho deta hai.

### Brute force

Saare pairs ek list me rakho aur har baar dhoondho. 100000 operations me list hazaaron pairs tak badhti hai, yaani billions of comparisons.

### Optimal

Chhoti lists ka array rakho. Code ko ek bade odd number se guna karo aur upar ke bits se list chuno. Negative code par bhi index sahi aata hai. Sirf wahi list dekho. Entries lists ki ginti ke teen chauthai se zyada hon to array double karke har pair dobara rakho. Chains chhoti rehti hain, to har call lagbhag ek step ki hai.

## Code likho

Ek `FineBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-late-fine-book-run]]

Time complexity O(1) on average for each operation hai aur extra space O(q) hai.

Aam galti: code ka sign kho dena, ya 0 ko gayab maanna.

**Map yaani array, hash, collision ke liye chain aur resize.**
