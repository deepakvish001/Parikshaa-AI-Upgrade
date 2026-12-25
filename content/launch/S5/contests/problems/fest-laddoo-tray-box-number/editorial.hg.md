## Samasya

**Har sawaal ke liye laddoo `p` ke dabbe ka number aur us dabbe ke laddoo batao.**

```text
Input     Output
2         3 3
13 3 7    10 2
22 2 15
```

13 laddoo 7 aur 6 me kat-te hain, phir 4, 3 aur 3, 3, aur 4 wala 2 aur 2 me. To dabbon me 2, 2, 3, 3, 3 laddoo hain, aur laddoo 7 dabba 3 ka aakhri hai.

## Samasya samjho

- Jis tray me zyada se zyada `k` laddoo hain wo kabhi nahi kat-ti.
- Odd tray ka extra laddoo left tray leti hai.
- Numbers 10^18 tak jaate hain, to 64-bit integers lo.

> **Note:** Dabbe 10^18 tak ho sakte hain, to unhe banana namumkin hai. Gin-na phir bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: saat laddoo aur chhote dabbe

7 laddoo aur zyada se zyada 3 wale dabbe lo. Cut se 4 aur 3 milte hain. 4 phir 2 aur 2 me kat-ta hai, jabki 3 pehle se dabba hai. To 3 dabbe hain, 2 ya 4 nahi. Laddoo 5 right tray ka pehla hai, to wo dabba 3 me hai.

**Kyun ye example?** Dono halves alag depth par rukte hain. Power of two wala andaza yahan fail hota hai.

### Brute force

Har tray ko recursion se kaato aur saare dabbe likho. Ye `O(n)` kaam hai, `n` 10^18 ke paas ho to bekaar.

### Optimal

Sirf laddoo `p` tak ka raasta chalo. Kisi tray par `L` left ka size ho. `p ≤ L` ho to left jao. Warna left tray ke dabbe jodo, `p` se `L` ghatao aur right jao. `x` wali tray ke dabbe ginne ke liye pehli depth `d` dhundho jahan `x >> d ≤ k`. Wahan saari `2^d` trays dabbe hain, bas jab `x >> d` barabar `k` ho to ek extra laddoo wali `x mod 2^d` trays ek baar aur kat-ti hain.

## Code likho

Input padho, `findBox` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-laddoo-tray-box-number-run]]

Time complexity O(t log² n) hai aur extra space O(1) hai.

Aam galti: floating point se divide karna, jo 2^53 se bade numbers chupchaap badal deta hai.

**Bahut bade tree me ek leaf dhundni ho to uska raasta chalo aur poore subtrees formula se gino.**
