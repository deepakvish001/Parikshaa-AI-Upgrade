## Samasya

**Batao ki pichhle minuton mein naya version purane se saaf taur par kharab kab hua, aur wo kab khatam hua.**

```text
Input
1
{"events": [{"at": 1, "by": "old", "moved": false}, {"at": 2, "by": "new", "moved": false}, {"at": 3, "by": "old", "moved": false}, {"at": 4, "by": "new", "moved": true}, {"at": 8, "by": "new", "moved": false}, {"at": 9, "by": "old", "moved": false}, {"at": 11, "by": "new", "moved": false}, {"at": 15, "by": "old", "moved": false}], "minutes": 10, "need": 2, "gap": 20}

Output
[[4, "on"], [15, "off"]]
```

Alarm minute 4 par on hota hai aur 15 par off, jab hataayi gayi ek complaint window se nikal jaati hai.

## Samasya samjho

- Purana version batata hai ki ye shaam kitni mushkil hai.
- Window mein `m - minutes` ke baad se `m` tak ke minute hain; theek `minutes` purana event bahar hai.
- Kam events ka matlab sab theek nahi hai, isliye alarm apni haalat rakhta hai.

> **Note:** 10 minute ki window jaldi aur baar baar bajti hai, 60 minute ki der se aur shaanti se. Use desk ke saath chuno, is hisaab se ki kisi ke dekhne se pehle wo kitni complaints jhel sakte hain.

## Hal tak pahuncho

### Example 1: ek busy minute

Purane version ka 1 mein se 0 hataaya gaya. Minute 5 mein chaar naye aate hain, pehla hataaya gaya. Pehle ke baad 1 mein se 1 hota, chaaron ke baad 4 mein se 1 hai. Gap 30 par koi alarm nahi.

**Kyun ye example?** Ye dikhata hai ki minute poora hone par hi faisla kyun hota hai.

### Brute force

Har minute ke liye saare events padho aur window wale chuno. Din ke 5000 events par ye laakhon comparisons hain, har shaam.

### Optimal

Dono versions ke seen aur moved rakho. Ek index events andar leta hai, doosra purane nikaalta hai, isliye har event do baar chhua jaata hai. Minute ke aakhri event par `need` dekho, phir multiply karke compare karo, aur badlaav tabhi likho jab haalat alag ho.

## Code likho

Input padho, `alarms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e) per case hai aur extra space O(1) hai.

Aam galti: Sirf naye version ke liye ek pakki line. Wo har toofaan mein bajti hai, aur ek hafte baad desk par koi use dekhta nahi.

**Naye version ko purane se naapo, unhi minuton mein.**
