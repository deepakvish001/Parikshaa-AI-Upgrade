## Samasya

**Har step ka faisla maangne wale ke us pal ke rights se karo, aur likho ki haq kiska tha.**

```text
Input
1
{"agent": {"pay": 500000, "order": 100000}, "events": [{"day": 1, "do": "give", "who": "Devika", "right": "pay", "up_to": 500000}, {"day": 1, "do": "ask", "job": "J1", "who": "Sonu"}, {"day": 1, "do": "step", "job": "J1", "right": "pay", "amount": 200000}, {"day": 2, "do": "cover", "of": "Devika", "by": "Arjun", "right": "pay", "up_to": 250000, "until": 8}, {"day": 3, "do": "ask", "job": "J2", "who": "Arjun"}, {"day": 3, "do": "step", "job": "J2", "right": "pay", "amount": 200000}, {"day": 3, "do": "step", "job": "J2", "right": "order", "amount": 150000}, {"day": 9, "do": "step", "job": "J2", "right": "pay", "amount": 200000}]}

Output
[{"verdict": "ask", "whom": ["Devika"]}, {"asked_by": "Arjun", "name": "Devika", "verdict": "run"}, {"verdict": "stop", "why": "agent"}, {"verdict": "ask", "whom": ["Devika"]}]
```

Sonu ka step Devika ke paas jaana hai. Arjun ka step cover chalne tak uske naam se chalta hai, din 9 ko nahi. Order khud agent ki limit par ruk jaata hai.

## Samasya samjho

- `"say"` se kuch nahi badalta, chahe koi bhi likhe.
- Cover ki keemat kabhi us se upar nahi jo dene wale ke paas abhi hai.
- Sabse pehla check agent ki apni limit hai.

> **Note:** Log ke do naam do alag sawaalon ke jawab hain: kisne chaaha, aur kisko jawab dena hai.

## Hal tak pahuncho

### Example 1: beta jo maa ki chitthi haath mein lekar parcel sign karta hai

Leela 80 tak de sakti hai aur Arjun ko 100 ka cover deti hai, din 5 tak. Din 4, 70: Leela ke naam se chalta hai. Leela ki limit 50 ho jaati hai. Din 5, 70: cover ki keemat ab 50 hai, aur koi de nahi sakta: stop.

**Kyun ye example?** Cover ko kisi ne chhua nahi, phir bhi wo kamzor ho gaya.

### Brute force

Har step par har limit aur har cover ke liye poora past ulta padho. State nahi chahiye, par wahi events har step par dobara padhe jaate hain.

### Optimal

Events ek baar chalao. Insaan ke hisaab se apni limits, dene wale, lene wale aur right ke hisaab se covers, aur har job ka maangne wala rakho. Step par paanch rules se neeche jao, aur cover ki keemat wahin nikalo.

## Code likho

Input padho, `log_steps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e * (p + c)) per case, for p people and c covers hai aur extra space O(p + c) hai.

Aam galti: Cover dete waqt hi dene wale ki limit usme copy kar dena. Baad ke badlaav phir us tak kabhi nahi pahunchte.

**Agent apne haath deta hai, apna haq kabhi nahi.**
