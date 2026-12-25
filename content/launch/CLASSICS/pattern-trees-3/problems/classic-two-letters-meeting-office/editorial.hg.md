## Samasya

**Do starting offices ke liye wo pehla office batao jo dono upar jaate raaston par ho.**

```text
Input         Output
6 2           1
0 1 1 2 2 4   2
3 4
6 5
```

Office 3 se 1, aur office 4 se 2 phir 1. Pehla common office 1 hai. Office 6 aur 5 dono office 2 par pahunchte hain, wahi unka pehla common office hai.

## Samasya samjho

- `up[i]` office `i` ke upar wala agla office hai, aur `0` matlab koi nahi.
- Raaste me starting office bhi shaamil hai.
- Jo raaste alag head offices par khatam hote hain unme kuch common nahi, to jawab `0` hai.

> **Note:** Do raaste ek baar mil jaayein to head office tak saath rehte hain. Isliye farq sirf milne wale office se pehle hota hai.

## Hal tak pahuncho

### Example 1: alag length wale do raaste

Raasta A lo 7, 4, 1 aur raasta B lo 9, 8, 5, 4, 1. Pehla pointer 7, 4, 1, 0, 9, 8, 5, 4 par jaata hai. Doosra 9, 8, 5, 4, 1, 0, 7, 4 par. Saat kadam baad dono office 4 par hain.

**Kyun ye example?** Apne apne hisson ki length 1 aur 3 hai. Raaste badalne se ye farq khatam ho jaata hai.

### Brute force

`a` ka poora raasta set me daalo aur `b` se upar tab tak chalo jab tak office set me na mile. Ye tez hai, par set me 100000 offices aa sakte hain, aur purane computer me itni jagah nahi.

### Optimal

Maano raaston ke apne hisse p aur r lambe hain, phir common hissa s. Pehla pointer apna raasta chalta hai, ek kadam value 0 par, phir doosra raasta. To wo milan wale office par p + s + 1 + r kadam me pahunchta hai. Doosre ko r + s + 1 + p kadam lagte hain, yaani utne hi. Agar kuch common nahi, to ant me dono ek saath 0 hote hain, isliye loop ruk jaata hai.

## Code likho

Input padho, `meetingOffice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-two-letters-meeting-of-run]]

Time complexity O(q · n) hai aur extra space O(1) extra hai.

Aam galti: pointer ko uske apne start se dobara chalana, ya head office par khade hote hi restart kar dena. Tab na milne wale raaston par loop kabhi khatam nahi hota.

**Dono raaste baari baari chalo, length ka farq apne aap mit jaata hai.**
