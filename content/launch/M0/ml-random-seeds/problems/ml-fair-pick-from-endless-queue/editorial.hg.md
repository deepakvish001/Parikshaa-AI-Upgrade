## Samasya

**`k` bachchon ka board rakho, jo ab tak aaye sab bachchon mein se fair tareeke se chune gaye hon, jabki groups ek ek karke aate hain.**

```text
Input          Output
2              0.666667 3 8
2 2            0.400000 3 4
3              1.000000 6
5 8 3          1.000000 6
0.5 0.5 0.25
2
9 4
0.5 0.25
3 2
1
6
0.75
0
```

Bachcha 3 slot 0 par aata hai aur roll 5 hatta hai. Bachcha 4 ka number 2 hai, jo koi slot nahi. Bachcha 5 slot 1 par aata hai aur roll 8 hatta hai.

## Samasya samjho

- Ginti `s` saare groups mein chalti rehti hai, kabhi reset nahi hoti.
- Naye bachche ko pehle gino, phir guna karo.
- Khaali group se kuch nahi badalta, par line phir bhi print hoti hai.

> **Note:** Ye fair kyun hai? Naya bachcha k/s ke mauke se andar aata hai. Jo board par tha uska mauka k/(s-1) tha aur wo 1/s ke mauke se slot khota hai, isliye k/(s-1) · (s-1)/s = k/s bachta hai. Sab phir barabar hain.

## Hal tak pahuncho

### Example 1: ek hi cap

`k` = 1, rolls 21, 22, 23 aur `u` = 0, 0.25, 0.5. Roll 21 slot 0 bharta hai. Roll 22 ke liye 0.25 · 2 = 0.5, to j = 0 aur 22 uski jagah leta hai. Roll 23 ke liye 0.5 · 3 = 1.5, to j = 1 aur kuch nahi badalta. Board par 22 hai aur mauka 1/3.

**Kyun ye example?** Ek bachcha andar aata hai aur ek chhoot jaata hai.

### Brute force

Saare bachche yaad rakho aur har group ke baad har slot mein aakhri baar aaya bachcha dhoondho. Memory queue ke saath badhti hai, aur 100 bachchon ke 400 groups mein wahi list baar baar padhni padti hai.

### Optimal

Jo board se hata wo kabhi wapas nahi aata, isliye sirf board aur ginti kaam ke hain. Har bachche par ek guna aur zyada se zyada ek badlaav lagta hai. Queue kitni bhi lambi ho, memory `k` slots hi rehti hai.

## Code likho

Ek `CapDraw` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total + g · k) hai aur extra space O(k) hai.

Aam galti: Har group ke saath ginti dobara shuru karna. Tab board par aakhri groups ka palda bahut bhaari ho jaata hai.

**`k` bachche aur ek ginti yaad rakho; baaki queue bhool sakte ho.**
