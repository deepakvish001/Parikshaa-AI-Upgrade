## Samasya

**Sabse kam pul banakar teen islands ko jodo.**

```text
Input       Output
3 2 1 2 3   2
1 2 1
2 3 1
```

Island 2 baaki do ke beech me hai. Dost 1 aur 3 ko island 2 tak ek ek naya pul chahiye.

## Samasya samjho

- `w = 0` wale link ki koi cost nahi.
- Do doston ka common pul ek hi baar ginta hai.
- Raaste doosre doston ke islands se guzar sakte hain.

> **Note:** Sabse sasta plan kabhi loop nahi maangta, to wo teeno islands ko jodne wala ek tree hai.

## Hal tak pahuncho

### Example 1: ek shared tana

Links 1-2, 2-3, 2-4 lo, sab `w = 1`, aur dost 1, 3 aur 4 par. Island 2 se har dost 1 pul door hai, to jod 3. Island 1 se jod 0 + 2 + 2 = 4.

**Kyun ye example?** Isse dikhta hai ki best milne ki jagah wo island ho sakta hai jahan koi nahi rehta.

### Brute force

Har island ko milne ki jagah maanke dobara search karo. 50000 searches, bahut slow.

### Optimal

Teen islands jodne wale tree me ek jagah hoti hai jahan teeno baahein milti hain. Uski cost teeno baahon ki cost ka jod hai. To har dost se har island tak ki cost 0-1 search se nikaalo: muft link deque ke aage, paid link peeche. Teeno ka sabse chhota jod jawab hai. Shared hissa do baar gina jaaye wala plan kabhi best nahi, kyunki milne ka island us hisse par khiskane se jod ghat jaata hai.

## Code likho

Input padho, `fewestBridges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-friends-build-the-fewest-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: ek dost se do sabse saste raaste jod dena. Beech ka island sasta ho sakta hai.

**Teen points ek meeting vertex se judte hain.**
