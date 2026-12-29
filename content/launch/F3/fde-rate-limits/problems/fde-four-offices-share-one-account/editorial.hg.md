## Samasya

**Har minute aise baanto ki chhoti maangein poori hon, badi maangon ko barabar hisse milein, aur bache texts baari baari se jaayein.**

```text
Input
1
{"limit": 10, "offices": [{"name": "Flood", "most": 100}, {"name": "Schools", "most": 100}], "minutes": [{"Flood": 3, "Schools": 4}, {"Flood": 20, "Schools": 20}]}

Output
[{"Flood": 3, "Schools": 4}, {"Flood": 5, "Schools": 5}]
```

Minute 1 mein sab ke liye jagah hai. Minute 2 mein dono aadhe se zyada maangte hain, isliye dono ko aadha milta hai.

## Samasya samjho

- Jo nahi gaya wo khoya nahi: wo rukta hai aur agle minute mein gina jaata hai.
- Office ka apna `most` uski maang ka hissa hai, baantne se pehle.
- Bache texts pichhle minutes ko dekhte hain, is minute ko nahi.

> **Note:** Koi office zyada paise de to use weight do. Tareeka wahi rehta hai, hisse weight ke hisaab se.

## Hal tak pahuncho

### Example 1: limit 100, maangein 10, 30, 80 aur 500

10 guna 4 offices 100 se kam hai, isliye 10 poora milta hai aur 90 bachte hain. 30 guna 3 theek 90 hai, isliye 30 poora aur 60 bachte hain. 80 guna 2, 60 se zyada hai, isliye aakhri do ko 30 milte hain.

**Kyun ye example?** Hissa 25 se 30 ho jaata hai kyunki chhote office ko apna poora hissa nahi chahiye tha.

### Brute force

Rounds mein ek ek text baanto. Ye khud rule hi hai, par das lakh ki limit par har minute das lakh steps.

### Optimal

Offices ko unki use karne ki ginti se sort karo. Jab tak chalu maang, aane wale saare offices ko dene par, bache hue mein aa jaati hai, use poora do. Jab na aaye, to bacha hua unme barabar baanto; remainder ek ek karke unhe jinhone ab tak sabse kam bheja.

## Code likho

Ek `Sharer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k) per minute, k offices hai aur extra space O(k) hai.

Aam galti: Pehle baantna aur `most` par baad mein kaatna. Kata hua hissa kisi ko nahi milta, aur log ruke rehte hain jabki account khaali hai.

**Sabse chhoti maang pehle poori karo, phir jo usne chhoda use baanto.**
