## Samasya

**c tak ka sabse bhaari load dhoondo jisme har board ka parent bhi laga ho.**

```text
Input   Output
4 10    10
0 4
1 3
1 5
0 6
```

Board 1 aur 4 seedhe beam par hain aur 4 + 6 = 10 wazan hai, jo theek c hai.

## Samasya samjho

- Kisi board ko chhodna matlab uske neeche ka sab chhodna.
- Ek hi hook ke boards alag alag chune jaate hain.
- Kuch na latkana 0 ka valid load hai.

> **Note:** Preorder me board ke neeche latakne wala hissa uske turant baad ek block hai.

## Hal tak pahuncho

### Example 1: ek chhota fork

2 wazan ka board 1, uske neeche 3 aur 4 wazan ke boards 2 aur 3, aur c = 8 lo. Preorder 1, 2, 3 me totals 0, 2, 5, 6 aur 9 bante hain. Jawab 6 hai.

**Kyun ye example?** Dono children bina do totals sets ko merge kiye jud jaate hain.

### Brute force

Boards ke saare sets azmao. Children ke totals ko jodi jodi merge karna bhi 500000 ke c ke liye bahut slow hai.

### Optimal

Boards ko preorder me likho aur har position se pehle totals ka bitset rakho. Board par bitset ko uske wazan se shift karke agli position me OR karo: board liya. Bina shift wala bitset uske subtree ke baad wali position me OR karo: board chhoda. Aakhri position ke baad wale bitset me har legal total hai.

## Code likho

Input padho, `heaviestLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hanging-signboards-under-one-b-run]]

Time complexity O(n · c / 64) hai aur extra space O(n · c / 64) at most hai.

Aam galti: input numbering ko preorder samajhna. Parent ka number chhota hona kaafi nahi.

**Preorder me parent ka niyam subtree ke upar ek jump ban jaata hai.**
