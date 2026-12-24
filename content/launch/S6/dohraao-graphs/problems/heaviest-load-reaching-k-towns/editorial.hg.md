## Samasya

**Har shehar aur ginti k ke liye wo sabse bhaari load batao jo phir bhi k shehar pahunche.**

```text
Input   Output
4 4 3   9
1 2 9   4
2 3 4   7
3 4 7
1 3 2
1 2
1 3
3 2
```

Limit 9 wali sadak 1 aur 2 jodti hai, phir 7 wali 3 aur 4, phir 4 wali dono jodon ko. To teeno jawab 9, 4 aur 7 hain.

## Samasya samjho

- Load `L` theek wahi sadkein le sakta hai jinki limit kam se kam `L` ho.
- Halka load zyada sadkein le sakta hai, kam kabhi nahi.
- Jawab hamesha kisi sadak ki limit hota hai, ya `-1`.

> **Note:** Saare sawaalon ke liye merges ka order ek hi hai, to sadkein ek hi baar process hoti hain.

## Hal tak pahuncho

### Example 1: kamzor pul se jude do jode

Sadkein 1-2 10 wali, 3-4 8 wali aur 2-3 3 wali lo. Shehar 3 aur k = 2 ke liye group limit 8 par size 2 hota hai. k = 4 ke liye limit 3 wale pul ka intezaar karna padta hai. Jawab 8 aur 3.

**Kyun ye example?** k badhne par wahi shehar alag jawab deta hai.

### Brute force

Har sawaal ke liye limits upar se neeche try karo aur har baar search karo. 20000 sawaal aur sadkon par ye namumkin hai.

### Optimal

Sadkein limit ke hisaab se sort karo, badi pehle. Jab sadak do groups jode, dono ke upar naya tree node banao, aur naye group ka size aur ye limit rakho. Shehar se upar jaate hue size sirf badhta hai aur limit sirf ghatti hai. Isliye size `k` se chhota rahe tab tak do ki powers me upar kudo; aakhri node ke parent me jawab hai.

## Code likho

Input padho, `heaviestLoads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heaviest-load-reaching-k-towns-run]]

Time complexity O((m + n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: sadkein kamzor se upar ki taraf jodna, jo ek alag sawaal ka jawab hai.

**Kram se kiye merges ka record tree ki tarah padha aur search kiya ja sakta hai.**
