## Samasya

**Auto ke fare me teen slabs hain: pehle 2 km ka flat 30 rupees, km 3 se 10 tak har km ke 15, aur 10 ke baad har km ke 12. `t` rides me se har ride ka fare print karo, function `fare(km)` aur ek ride sambhalne wale function `solve()` ki madad se.**

```text
Input          Output
3              30
2              150
10             186
13
```

2 km ki ride poori flat hai: `30`. 10 km ki ride `30 + 8 × 15 = 150`. 13 km ki ride pehle 10 km ke `150` deti hai aur baaki ke `3 × 12 = 36`: `186`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal kinaaron (edges) ke hain: "Kya 2 km abhi bhi flat hai? km 10 ka charge 15 hai ya 12?" Ek galat jawab har lambi ride ka fare badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **rides** milti hain, har line me ek.
- Har ride **ek poora number** hai: uski lambai km me.
- Har ride ke liye hum **ek number print karte hain: rupees me fare**.
- Fare **slabs** se banta hai. Har km theek ek slab me aata hai, aur pehle 2 km saath me ek flat 30 dete hain.
- Samasya **do functions** maangti hai. `fare(km)` paise ka hisaab karta hai. `solve()` ek test case karta hai: padho, `fare` bulao, print karo.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long fare(long long km) {
    // return the fare of one ride
}

void solve() {
    // read one km, print fare(km)
}
```

`fare` ke andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek km), bahar kya aata hai (ek fare), aur `main` ko bas `solve()` ko `t` baar bulana hai.

### Ride ke baare me sawaal

- Kya `km` 0 ho sakta hai? **Nahi**. Sabse chhoti ride 1 km ki hai.
- Kya `km` 1 ho sakta hai? **Haan**, aur wo bhi poore 30 deta hai.
- Kya km 2 flat slab me hai? **Haan**.
- Kya km 10, 15 rupees wale slab me hai? **Haan**. 12 rupees wala slab km 11 se shuru hota hai.
- Ride kitni lambi ho sakti hai? **10^6 km tak.** Sabse bada fare lagbhag 1.2·10^7 hai, jo 32-bit `int` me aa jaata hai, par hum `long long` / `long` lete hain taaki aadat surakshit rahe.

> **Note:** "Kya km 10 andar hai ya bahar?" jaise sawaal chhote lagte hain. Slab wali samasya me yahi poori samasya hain: neeche jo bhi galat jawab dekhenge, har ek me koi kinara ek km idhar-udhar gina gaya hai.

### Output ke baare me sawaal

- Har ride ke liye ek line, input ke kram me.
- Sirf number, na "Rs" na koi space.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2   ->  30
```

**Kyun ye example?** Ye flat slab ka aakhri km hai. Agar hamara code sochta hai ki flat slab sirf km 1 hai, to ye ride galat aayegi.

```text
10  ->  150
```

**Kyun ye example?** Ye 15 rupees wale slab ka aakhri km hai. 15 rupees wale km hain km 3, 4, 5, 6, 7, 8, 9 aur 10: yaani **8 km**, na 7 na 10. Isliye `30 + 8 × 15 = 150`.

```text
13  ->  186
```

**Kyun ye example?** Ye teeno slabs se guzarta hai. Ye jaanchta hai ki pehle 10 km apne daam par lage aur sirf aakhri 3 km 12 par.

Haath se chalane ke liye hum teeno lenge, kyunki har ek alag slab me khatam hota hai.

Kuch observations:

- Har ride flat 30 deti hi hai, kyunki har ride kam se kam 1 km ki hai.
- Jo ride km `km` par khatam hoti hai (3 aur 10 ke beech), usme 15 rupees wale km `km - 2` hain: hum km 3 se km `km` tak ginte hain.
- 10 km se lambi har ride apne pehle 10 km ke liye ek hi rakam deti hai: `30 + 8 × 15 = 150`.

### Brute force

Sabse seedha idea: meter ki tarah ride ko ek-ek km chalo.

```python
def fare(km):
    cost = 30
    for step in range(3, km + 1):
        if step <= 10:
            cost += 15
        else:
            cost += 12
    return cost
```

Ye sahi hai, aur haath se jawab jaanchne ka achha tareeka hai. Par 10^6 km ki ride me 10^6 kadam lagte hain, aur hume 5·10^4 rides mil sakti hain. Ye lagbhag 5·10^10 kadam hain: bahut dheema.

### Optimal

Loop ek slab ke andar wahi daam baar-baar jodta hai. 15 ko aath baar jodna bas `8 × 15` hai. To hum ek guna (multiplication) se poora slab paar kar sakte hain.

**Key insight: pata karo ride kis slab me khatam hoti hai, phir us slab ka ek formula lagao.**

```python
def fare(km):
    if km <= 2:
        cost = 30
    elif km <= 10:
        cost = 30 + (km - 2) * 15
    else:
        cost = 30 + 8 * 15 + (km - 10) * 12
    return cost
```

Aur `solve()` teen line ka hai: `km` padho, `fare(km)` bulao, jawab print karo.

Chalo teeno examples par haath se chalate hain, pehle se shuru karke:

- `fare(2)`: kya `2 <= 2`? Haan. `cost = 30`.
- `fare(10)`: kya `10 <= 2`? Nahi. Kya `10 <= 10`? Haan. `cost = 30 + (10 - 2) × 15 = 30 + 120 = 150`.
- `fare(13)`: kya `13 <= 10`? Nahi. `cost = 30 + 120 + (13 - 10) × 12 = 150 + 36 = 186`.

> **Note:** Formulas ko wahan jaancho jahan do slabs milte hain. Beech wale formula se `fare(10)` 150 hai, aur lambe formula se 10 par `150 + 0 = 150` bhi aata. Jab kinare par dono taraf ek jawab aaye, to slabs sahi jude hain.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar "km 3 se 10" padh kar `(km - 3) * 15` likhte hain. `fare(3)` aazmao: ye `30 + 0 = 30` deta hai, par km 3 ke 15 aur lagne chahiye, to jawab 45 hai. **Seekh: `a` se `b` tak ke km ginne ke liye `b - a + 1` lo. Har slab ka pehla km test karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `fare` ke har raaste par `cost` set hota hai? Haan: har slab ki ek branch, aur `else` baaki sab pakad leta hai.
- Kya dono kinaron par `<=` laga hai? Haan: `km <= 2` aur `km <= 10`.
- Kya `solve()` theek ek number padhta hai aur theek ek line print karta hai? Haan.
- Kya `main`, `solve()` ko `t` baar bulata hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har ride kis slab me khatam hui, cost kya bani, aur `solve` ne kya print kiya.

[[visual:auto-fare-dry-run]]

### Time complexity kya hai?

`fare` zyada se zyada do tulna aur ek formula karta hai, to har ride `O(1)` hai aur kul time complexity `O(t)` hai. Brute force har ride ke liye `O(km)` hai, jo lambi rides ke liye bahut dheema hai.

### Space complexity kya hai?

`O(1)` extra. Hum sirf output ka text rakhte hain, jo `O(t)` characters hai.

### Dilchasp observations

- Brute force meter ki tarah chala; optimal **poore slab ek saath paar** karta hai, guna se. Ye wahi idea hai jaise "15 ko aath baar jodo" ki jagah `8 × 15`.
- `solve()` se `main` chhota ho jaata hai. Jab samasya me `t` test cases hon, ek case ko `solve()` me rakhne se har hissa chhota aur test karne me aasan rehta hai.
- Kinare 2, 3, 10 aur 11 wo chaar rides hain jo lagbhag har slab bug pakad leti hain.

### Aam galtiyan

- 15 rupees wale km ko `km - 3` ginna. Tab 3 km ki ride 30 ki ho jaati hai.
- Lambi ride me 15 wale 8 km ki jagah 9 km jodna. 10 km se lambi har ride 15 zyada ki ho jaati hai.
- Poori lambi ride ko 12 par charge karna (`km * 12`). Tab 11 km ki ride 162 ki jagah 132 ki ho jaati hai.
- `<=` ki jagah `<` lagana aur phir aisa formula jo kinare par match na kare.

### Edge cases jo hamare tests jaanchte hain

1, 2, 3, 9, 10, 11 aur 12 km ki rides, sabse lambi 10^6 km ki ride, bahut saari rides jo sirf kinaron par hain, aur 5·10^4 rides wale lambe inputs.

### Interview follow-ups

- "Agar shahar chautha slab jode, jaise 50 km ke baad 10 per km?" Ek aur `else if` jodo aur pehle 50 km ki ek aur fixed rakam.
- "Agar slab ke daam input se aayein?" Kinare aur daam variables me rakho, aur wahi formulas phir bhi chalenge.

**Reflection naye idea ko purane se jodta hai: slab formula bas barabar jodne wala loop hai, jo ek guna me simat gaya.**
