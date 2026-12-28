## Samasya

**Moves ki table se nikaalo ki har square par kitne hisse ka samay jaata hai, aur goal tak pahunchne aur wapas aane mein average kitne moves lagte hain.**

```text
Input   Output
1       0.400000000 0.400000000 0.200000000
3 0     0.000000000 1.000000000 2.000000000
0 1 1   2.500000000
1 0 0
0 1 0
```

Square 0 ka share 0.4 hai aur wapsi ka samay 2.5, aur 1 / 0.4 yaani 2.5. Ye hamesha sach hai: har 2.5 moves mein ek visit matlab 0.4 samay.

## Samasya samjho

- Rows batati hain ki token **kahan se** jaata hai; har row apne jod se divide hoti hai.
- Goal par steps 0 hain, par `back` kam se kam 1 hai.
- Token hamesha do groups ke beech badalta rahe, tab bhi shares hote hain.

> **Note:** Dono systems alag hain, isliye `back * shares[goal]` 1 hona chahiye. Ye tumhare kaam ki muft jaanch hai.

## Hal tak pahuncho

### Example 1: ek neend wala square

Square 0 hamesha 1 par jaata hai; square 1 chance 3/4 se rukta hai aur 1/4 se 0 par jaata hai. Goal 0 hai. 1 se: $h = 1 + \frac{3}{4} h$, isliye $h = 4$. 0 par wapsi 1 + 4 = 5 moves leti hai, aur 0 ka share 1/5 hai.

**Kyun ye example?** Ek hi unknown se dikh jaata hai ki "1 kharch karo, phir kahin aur khade ho" equation kaise banta hai.

### Brute force

Har square ko goal maan kar steps solve karo aur har wapsi samay ko share mein badlo. Ye ek ki jagah `n` systems hain.

### Optimal

Shares `n` equations maante hain, par unka jod 0 = 0 hai, isliye ek ki zaroorat nahi. Uski jagah "jod 1 hai" rakho aur solve karo. Steps ke liye $h_i = 1 + \sum_j P_{ij} h_j$, goal par $h = 0$: goal ki row aur column hatao aur dobara solve karo.

## Code likho

Input padho, `long_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: Table se baar baar guna karna aur ummeed karna ki sab ruk jaayega. Do groups ke beech badalne wale board par ye kabhi nahi hota.

**"Hamesha" wala sawaal aksar equations ka ek chhota system hota hai.**
