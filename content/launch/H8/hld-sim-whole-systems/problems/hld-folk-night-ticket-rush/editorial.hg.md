## Samasya

**Aise doors, hold ka time aur payment slots dhoondo jo time par kaafi seats bech dein, kam log late hon aur budget me rahein.**

```text
Input
2
{"seats": 100, "crowd": 300, "goal": 90, "late_max": 0, "by": 10, "form_min": 1, "quit_every": 5, "per_door": 10, "per_slot": 5, "down": [4, 2], "door_price": 20, "slot_price": 30, "budget": 130}
{"seats": 100, "crowd": 300, "goal": 90, "late_max": 0, "by": 10, "form_min": 1, "quit_every": 5, "per_door": 10, "per_slot": 5, "down": [4, 2], "door_price": 20, "slot_price": 30, "budget": 125}

Output
{"doors": 2, "hold": 5, "slots": 3}
sold:ok late:ok cost:ok
null
no design
```

5 minute ke hold me line ke log bank band rehne tak apni seat nahi khote, aur ye hold quitters ki seats bhi khaali kar deta hai.

## Samasya samjho

- Doors seats bharte hain, slots line khaali karte hain, aur beech me kiski seat jaayegi ye hold tay karta hai.
- Bank band ho to line nahi hilti, par har hold ka time chalta rehta hai.
- Quitter ki seat poora hold beetne ke baad hi lautti hai.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhare design ke saath wahi sale chalata hai.

## Hal tak pahuncho

### Example 1: bank band ho to hold kitna lamba

Maan lo form me 1 minute lagta hai aur bank 3 minute band hai. Bank band hone se theek pehle andar aaya insaan line me lagta hai aur poore 3 minute rukta hai, phir aage walon ka time alag. Aage 30 log hon aur har minute 15 payments, to 2 minute aur. Yahan 4 ka hold chhota hai, aur 15 ka hold quitters ki seats ko 15 minute band rakhta hai.

**Kyun ye example?** Hold ko line ke sabse lambe intezaar se zyada chalna hai, aur wo intezaar doors aur slots par nirbhar hai.

### Brute force

Kul 40 × 20 × 40 yaani 32,000 design hain, aur har ek sale ke 30 minute tak chalata hai.

### Optimal

Teeno number ek doosre ko aise kheenchte hain ki koi formula nahi dikhata, isliye simulator ko bolne do, par sirf un designs ke liye jinka mauka hai. Gino kitne log andar aane chahiye taaki unme `goal` log quitter na hon; isse sabse kam doors milte hain. Gino bank kitne minute khula hai; isse sabse kam slots milte hain. Doosri taraf se budget kaat deta hai. Beech ke jodon ke liye `form_min` se upar har hold aazmao.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(pairs in the budget · hold · by · hold) hai aur extra space O(by) hai.

Aam galti: Sabse kam doors aur sabse kam slots lekar wahin ruk jaana. Har number akela sahi hai, par saath me slots bank band hone se pehle thode khaali rehte hain aur baad me kami poori nahi hoti.

**Hold ek buyer se kiya vaada hai jiska daam agla buyer deta hai, isliye use utna hi lamba rakho jitna line ko chahiye.**
