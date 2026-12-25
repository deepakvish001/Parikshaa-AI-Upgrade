## Samasya

**Note ke har `HH:MM` ko `d` minutes khiskao aur baaki sab characters rakho.**

```text
Input                           Output
2                               lights 07:15, shot (07:50)
45 lights 06:30, shot (07:05)   pack 23:55
-10 pack 00:05
```

`06:30` mein 45 minute jodne par `07:15` aur `07:05` mein 45 jodne par `07:50`. Doosre note mein `00:05` se 10 minute ghatane par aadhi raat ke peeche `23:55` aata hai.

## Samasya samjho

- Sirf paanch characters wale times badalte hain; brackets, words aur doosre numbers rehte hain.
- Result 1440 minutes ke din mein gol ghoomta hai.
- Time ke dono hisson mein hamesha do digits hote hain.

> **Note:** `replace` nayi string deta hai; jo note diya tha wo nahi badalta.

## Hal tak pahuncho

### Example 1: aadhi raat ke peeche jaana

`03:10` aur `d = -200` lo. Minutes mein ye 190 hai, aur 190 - 200 hota hai -10. JavaScript mein `-10 % 1440` phir bhi -10 hai, to 1440 jodo aur dobara remainder lo: 1430. Yaani 23 ghante 50 minute, likha `23:50`.

**Kyun ye example?** yahi wo case hai jahan sadha remainder kaafi nahi.

### Brute force

Note par aage badho, dekho ki agle paanch characters digit, digit, colon, digit, digit hain ya nahi, aur ya to unhe badlo ya ek character copy karo. Sahi hai par lamba.

### Optimal

`g` wala pattern `(\d\d):(\d\d)` har time dhoondta hai aur dono groups function ko deta hai. `h * 60 + m + d` nikalo, double remainder se 0 se 1439 ke beech lao, phir ghante aur minutes mein todo aur dono ko `padStart` se pad karo.

## Code likho

Input padho, `shiftTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * L) hai aur extra space O(L) hai.

Aam galti: ye bhoolna ki `%` baayein number ka sign rakhta hai, ya `7:5` bina zero ke print karna.

**Text ko number banao, hisaab karo, aur wapas format karo.**
