## Samasya

**Engine runs ko har site ki apni ghadi ke dinon mein baanto.**

```text
Input
1
{"offsets": {"Pune": 330, "Dubai": 240}, "now": "2026-03-05T00:00Z", "runs": [{"site": "Pune", "start": "2026-03-01T20:00Z", "end": "2026-03-01T21:30Z"}, {"site": "Dubai", "start": "2026-03-01T08:00Z", "end": "2026-03-01T09:00Z"}, {"site": "Pune", "start": "2026-03-01T06:00Z", "end": "2026-03-01T06:45Z"}]}

Output
[{"day": "2026-03-01", "minutes": 60, "site": "Dubai"}, {"day": "2026-03-01", "minutes": 45, "site": "Pune"}, {"day": "2026-03-02", "minutes": 90, "site": "Pune"}]
```

20:00 UTC ka run Pune mein 01:30 par hota hai, isliye uske 90 minute agle din mein jaate hain.

## Samasya samjho

- Din site ka din hai, UTC text mein likhi date nahi.
- Offset mein aadhe ghante bhi ho sakte hain: 330 minute, 5 ghante nahi.
- Ek run kai dinon ko chhoo sakta hai.

> **Note:** India, Dubai aur Singapore apni ghadi kabhi nahi badalte, isliye ek number kaafi hai. Jahan summer time hota hai wahan library se zone ka naam use karo.

## Hal tak pahuncho

### Example 1: raat ki bus company

Offset 330, run 17:00 se 20:00 UTC. Site par ye 22:30 se 01:30 hai. Agli aadhi raat 90 minute door hai, isliye 90 minute pehle din ko aur 90 doosre din ko.

**Kyun ye example?** UTC mein ye run ek hi din ke andar hai, phir bhi kat jaata hai.

### Brute force

Har run ke aas paas ke saare din dekho aur common hissa naapo. Bharose ka tareeka hai, par ek ghante ke run ke liye darjan bhar din dekhta hai.

### Optimal

Dono siron mein offset jodo. Jab tak start end se pehle hai, agli aadhi raat aur end mein se jo paas ho wo lo, minutes start ke din mein jodo, aur start ko wahan le jao.

## Code likho

Input padho, `engine_minutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d + k log k) per case, for runs of d days and k rows hai aur extra space O(k) hai.

Aam galti: UTC time ke pehle das letters ko din maan lena. Tab Pune ke liye 18:30 se 24:00 UTC tak ka sab kuch ek din pehle chala jaata hai.

**Pehle ghadi badlo, din uske baad kaato.**
