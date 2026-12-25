## Samasya

**Merges aur elections follow karo aur poochne par club ka president batao.**

```text
Input   Output
5 6     2
1 4 2   5
1 5 4
2 5
3 5
1 1 4
2 1
```

Students 4 aur 2 ke clubs barabar hain, to 2 lead karta hai. 5 ka club us jodi se chhota hai, to president 2 hi rehta hai. Election use 5 bana deta hai, aur akela student 1 use badal nahi sakta.

## Samasya samjho

- President pehle club size se aur sirf tie par roll number se tay hota hai.
- Election president ko turant badal deta hai.
- Tie par presidents ke number milaaye jaate hain, naam liye gaye members ke nahi.

> **Note:** President aur DSU leader do alag cheezein hain.

## Hal tak pahuncho

### Example 1: election aage wale tie ko palat deta hai

Clubs {1, 2} aur {3, 4} ke presidents 1 aur 3 hain. Election 2 ko pehle club ka president banata hai. Barabar clubs ke merge par 2 aur 3 milaaye jaate hain, to 2 lead karta hai. Koi doosra election alag nateeja de sakta tha.

**Kyun ye example?** Tie maujooda presidents se tay hota hai, isliye purane elections matter karte hain.

### Brute force

Har student ka club label rakho. Merge par sabko scan karke dono clubs gino, president chuno aur labels badlo. Ye har merge par order n kaam hai.

### Optimal

Sizes wala disjoint set union rakho, aur doosri array me har leader par president. Do alag leaders ke merge par pehle size aur phir president number se winner tay karo, doosre leader ko uske neeche lagao aur sizes jodo. Winner bada ya barabar club hai, to ye union by size bhi hai. Election x ko x ke leader par likhta hai.

## Code likho

Input padho, `presidents` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:president-after-clubs-merge-run]]

Time complexity O(n + q · α(n)) hai aur extra space O(n) hai.

Aam galti: DSU leader ko hi president maan lena, jo pehle election ke baad toot jaata hai.

**Set ki jaankari leader ke paas rakho, leader ko hi jaankari mat banao.**
