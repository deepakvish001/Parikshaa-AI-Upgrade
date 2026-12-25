## Samasya

**Roads ki har range ke liye policemen aise lagao ki har road par theek ek ho, sabse kam kharche me.**

```text
Input       Output
5 5 2       3
5 1 6 3 2   8
1 2
2 3
4 5
3 1
3 4
1 3
2 5
```

Roads 1 se 3 do groups deti hain. Pehle ka kharcha min(5 + 6, 1) = 1 aur doosre ka min(3, 2) = 2, to 3. Roads 2 se 5 ek group deti hain: min(6 + 2, 5 + 1 + 3) = 8.

## Samasya samjho

- "Theek ek sira" ka matlab hai ki road ke do sire hamesha alag hain: ek par policeman hai, doosre par nahi.
- Isliye ek crossing apne poore group ko tay kar deta hai. Group ke do tareeke hain, aur groups ek doosre ko nahi chhoote.
- Odd roads wala ring visit ko impossible bana deta hai.

> **Note:** Jis crossing par visit ki koi road nahi, uska kharcha 0 hai, kyunki wo khaali rehta hai.

## Hal tak pahuncho

### Example 1: do groups jo milte hain

Kharche 4, 1, 3, 9 lo aur roads 1-2, 3-4, 2-3. Do roads ke baad kharcha 1 + 3 = 4 hai. Road 2-3 groups ko jodti hai. Ab 2 aur 4 ek side par hain (10), aur 1 aur 3 doosri par (7). Kharcha 4 se 7 ho jaata hai.

**Kyun ye example?** Naya kharcha do purane minimums se nahi banta. Group ke dono sums chahiye, aur jodne ke baad seedha ghata kar wapas nahi ja sakte.

### Brute force

Har visit par graph ko phir se colour karo. Ye 40000 visits aur har ek me 12000 tak roads hain, karib 500 million slow steps.

### Optimal

Ek union-find rakho jisme har crossing jaanta hai ki wo parent wali side par hai ya nahi, aur har root dono sides ka kharcha rakhta hai. Chhota group bade me jodo, path compression ke bina, taaki join undo ho sake. `l` ke ek block ki visits lo, `r` se sort karke. Block ke baad ki roads judti hain aur rehti hain. `l` se block ke end tak ki roads ek visit ke liye judti hain, log me likhi jaati hain, aur ulte kram me wapas li jaati hain.

## Code likho

Input padho, `guardCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-policeman-per-road-inspect-run]]

Time complexity O((n + m) · √q · log n) hai aur extra space O(n + m + q) hai.

Aam galti: join wapas lete waqt side ka badlav bhool jaana. Tab bade group ke dono sums aage ki saari visits ke liye galat ho jaate hain.

**Jab jodna aasan ho aur nikaalna mushkil, to questions ko aise lagao ki sirf undo karna pade.**
