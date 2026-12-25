## Samasya

**Naye rescue post ke liye ek village chuno taaki kam se kam villages exposed rahein.**

```text
Input    Output
9 10 1   5 2
1
1 2
2 3
3 1
3 4
4 5
5 8
8 9
9 5
2 6
6 7
```

Ring 1, 2, 3 me akela post hai. Group 5, 8, 9 village 4 ke neeche latka hai, to wahan post 4 villages bachata hai aur 6, 7 reh jaate hain.

## Samasya samjho

- Sadak villages ko tabhi kaat sakti hai jab wo lifeline (bridge) ho.
- Post wala village kabhi exposed nahi hota, aur do posts ke beech wala village bhi safe hai.
- Agar abhi kuch exposed nahi, to jawab `1 0` hai.

> **Note:** Do villages ke beech do sadkein kabhi lifeline nahi hoti, isliye parent sadak ko uske number se skip karo.

## Hal tak pahuncho

### Example 1: ek fork aur ek ring

Line 1-2-3 lo, post 1 me, aur sadkein 2-4, 4-5, 5-6, 6-4 jodo. Groups hain 1, 2, 3 aur 4-5-6. Post 3 me 2 villages bachata hai. Ring me post 4 villages bachata hai, to ring jeetti hai.

**Kyun ye example?** Dono taraf sadkon ki ginti barabar hai, par villages ki ginti alag hai.

### Brute force

Har village try karo, har sadak band karke dobara search karo. Ye lagbhag n guna m searches hain, limit se bahut zyada.

### Optimal

Low values se lifelines nikaalo aur unke bina jude har group ko ek node bana do. Result ek tree hai. Ise post wale group par root karo. Group safe hai agar uske subtree me koi post ho, kyunki koi bhi sadak band ho, upar ya neeche ka post milta hai. Baaki groups exposed hain. Naya post apne group se safe hisse tak ke groups bachata hai. To `gain[group] = gain[parent] + size`, aur sabse bada gain jeetta hai. Best groups me sabse chhota village number lo.

## Code likho

Input padho, `onePost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-more-rescue-post-for-hills-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf post wale groups ko safe maanna, ya sabse zyada villages wale raaste ki jagah sabse gehra group chunna.

**Safe matlab posts ke beech; naya post ek aur raasta khareedta hai.**
