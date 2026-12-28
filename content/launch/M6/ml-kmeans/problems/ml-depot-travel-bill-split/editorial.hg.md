## Samasya

**Har depot ke mean tak ke squared distances jodo, aur unki tulna ek common mean tak ke squared distances se karo.**

```text
Input     Output
1         2.000000 2.000000
4 2 2     4.000000 0.955056
0 0
2 0
10 1
10 3
0 0 1 1
```

Har depot ka bill 2 hai, isliye poora bill 4 hai; beech ka ek depot 89 ka padta, aur 1 - 4/89 yaani 0.955056.

## Samasya samjho

- Depots input mein nahi hain: har ek apne stalls ka mean hai.
- Bills depot numbers ke kram mein aate hain, khaali depots ke bhi.
- Common beech saare stalls ka mean hai, depots ka mean nahi.

> **Note:** Kisi group ko todne par share badhta hai ya wahi rehta hai, aur jab har stall ka apna depot ho to 1 hota hai. Isliye sirf bada share ye nahi batata ki grouping achhi hai.

## Hal tak pahuncho

### Example 1: sadak par chaar stalls

Stalls 0, 2, 7 owner 0 ke aur 11 owner 1 ka. Depots 3 aur 11 hain. Bills: 9 + 1 + 16 = 26 aur 0. Beech 5 hai, T = 25 + 9 + 4 + 36 = 74. R = 1 - 26/74 = 0.648649.

**Kyun ye example?** Groups ke size alag hain, isliye depots ka mean, 7, asli beech 5 nahi hai.

### Brute force

Har depot ke stalls jama karo, unka mean nikaalo aur squares jodo. Isme `k` depots mein se har ek ke liye saare stalls ek baar dekhe jaate hain.

### Optimal

Rows ko owner ke hisaab se jodo aur ginti se divide karo, khaali ginti ko 1 maan kar. Phir `centre[owner]` har stall ko uske depot ke saamne rakhta hai, aur `np.bincount` weights ke saath squared gaps ko owner ke hisaab se jodta hai. Total ke liye bas ek aur mean chahiye.

## Code likho

Input padho, `travel_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d + k d) hai aur extra space O(n d + k d) hai.

Aam galti: `T == 0` jaanchna. Barabar decimals ka mean aakhri digit mein hil sakta hai, tab T ek bahut chhota number banta hai aur division bekaar jawab deta hai. Uski jagah rows ki tulna karo.

**Groups ke andar ka scatter, sabke scatter se divide karke, ek se ghatao.**
