## Samasya

**Engine aur gearbox ko gaadi ke methods ke peeche rakho.**

```text
Input                 Output
10                    no
car red petrol 60 3   yes
up red                yes
start red             240
up red                yes
drive red 2           300
up red                on 2 540
drive red 5           1 0 2
state red             yes
calls red
stop red
```

Pehla `up` mana hota hai, kyunki engine band hai. Phir gear 1 mein 2 km ke 2 × 60 × 2 = 240 lagte hain, aur gear 2 mein 5 km ke 300.

## Samasya samjho

- Driver engine ya gearbox ko kabhi nahi dekhta. Isliye dono parts ke beech ke niyam sirf gaadi mein reh sakte hain.
- "Sirf jab engine chal raha ho" engine se ek sawaal hai, jo har call par poocha jaata hai.
- Saari drives ka fuel gaadi ka hai, kyunki engine badla ja sakta hai.

> **Note:** Call ko apne part tak aage bhejna delegation kehlata hai.

## Hal tak pahuncho

### Example 1: chhoti battery wali van

Battery 3 km chalti hai. Hum start karte hain, gear upar karte hain aur 4 km chalate hain: 4 lagta hai, aur engine khud band ho jaata hai. Gaadi bolti hai `off 1 4`. Gear upar karna mana hai, neeche karna chalta hai.

**Kyun ye example?** Kisi ne gaadi par `stop` call nahi kiya, aur use phir bhi pata hai.

### Brute force

Gaadi ko running, gear aur fuel per km ke apne fields do. Petrol engine ke saath chal jaata hai. Doosre engine ke liye gaadi ko niyamon ka doosra set chahiye, aur engine khatam hone par bhi uska flag true rehta hai.

### Optimal

Gaadi ke paas ek `Engine` aur ek `Gearbox` hai. Har method pehle poochta hai, niyam mana kare to false return karta hai, aur tabhi part ko bolta hai. Sirf `stop` dono parts se baat karta hai. `isRunning()` aur `gear()` sawaal ko bas aage bhejte hain, aur baaki methods inhi ko use karte hain.

```text
   driver ---> Car <*>----1----> Gearbox
               start, stop       gear, up, down, neutral
               shiftUp, shiftDown
               drive             «interface»
               changeEngine      Engine
               fuelUsed <*>--1-> start, stop
                                 isRunning, pull
                                   ^          ^
                                   |          |
                           PetrolEngine   the program's
```

## Code likho

Ek `Car` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(1) hai.

Aam galti: Gaadi mein `running` field, jo `start` mein set aur `stop` mein clear hota hai. Ab ek baat do jagah rakhi hai, aur badalne par sirf ek ko pata chalta hai.

**Har baat usi part mein rakho jiski wo hai, aur wahin poocho.**
