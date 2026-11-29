## Samasya

**Har din hume line me lage ration card numbers ki list milti hai. Print karna hai ki kitne alag card numbers do ya zyada baar aaye. Har din zero se shuru hota hai.**

```text
Input                Output
3                    2
6                    1
4 7 4 9 7 4          1
3
1000000 1 1000000
4
9 9 9 9
```

Din 1 par card 4 teen baar aata hai aur card 7 do baar. Card 9 ek baar aata hai. To do alag cards dohraate hain, aur jawab `2` hai, `3` nahi.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain. Ye chapter hume jaan-boojh kar Polya ke chaar kadam use karne ko kehta hai: samjho, plan banao, code likho, jaancho.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Shabd dheere padho aur poochho ki wo kis pattern ki taraf ishaara karte hain.

Chalo statement ko uske **key parts** me todte hain:

- Hume `t` **din** milte hain, aur har din **alag** hai.
- Ek din `n` **card numbers** ki list hai, har ek 1 se 1000000 tak.
- Hum wo **alag card numbers** ginte hain jinki ginti **kam se kam 2** hai. Extra copies nahi ginte.
- Ek baar dikha card nahi gina jaata, aur jawab `0` bhi ho sakta hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int main() {
    // read t
    // for each day: read n, read the n card numbers
    //     count how many card numbers reach a count of 2
    //     print that number
    //     clean the boxes this day used
    return 0;
}
```

### Input ke baare me sawaal

- Kya ek din khaali ho sakta hai? **Nahi**. `n` kam se kam 1 hai.
- Card number kitna bada? **1 se 10^6**.
- Kya list sorted hai? **Nahi**.
- Kul kitne cards? **Zyada se zyada 2·10^5**, saare din milakar.
- Kitne din? **2·10^4 tak**. Kai din bahut chhote ho sakte hain.

### Output ke baare me sawaal

- Har din ka ek number, dinon ke kram me.
- Jawab zyada se zyada `n / 2` hai, isliye `int` kaafi hai.

> **Note:** Yahan "kitne din?" ka sawaal utna hi zaroori hai jitna "kitne cards?". `2·10^4` dinon ke saath, jo kaam har din ek baar hota hai wo chhota hona chahiye.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 7 4 9 7 4   ->  2
```

**Kyun ye example?** Card 4 teen baar aata hai. Ye jaanchta hai ki card ek hi baar gina jaaye, chahe uski kitni bhi copies hon.

```text
day 1: 5 8 1   ->  0
day 2: 8 5     ->  0
```

**Kyun ye example?** Cards 5 aur 8 har din ek baar aate hain. Agar din 1 ki ginti rakh li, to din 2 par wo dohraate hue dikhte hain. Tab `2` print hoga, jo galat hai.

```text
9 9 9 9       ->  1
```

**Kyun ye example?** Ek hi card poori list bhar deta hai. Jawab phir bhi `1` hai.

Kuch observations:

- Card number ek **chhota poora number** hai (zyada se zyada 10^6), aur hume **ginna** hai ki har ek kitni baar aaya. Ye **count array** ki taraf ishaara hai: har card number ka ek box, jaise frequency chapter me.
- Card ko **usi pal** ginna chahiye jab uska box 2 bane. Teesri aur aage ki copies box ko 3, 4 wagairah banati hain, aur wo naye repeat nahi hain.
- Array me 10^6 + 1 boxes hain, par ek din me sirf 5 cards ho sakte hain. Har din saare 10^6 boxes saaf karna hi wo dheema hissa hai jisse bachna hai.

### Brute force

Har card ke liye peechhe dekho ki pehle mila tha ya nahi. Agar ye uski pehli baar hai, to poori list me uski copies gino:

```python
for i in range(n):
    first_time = True
    for j in range(i):
        if cards[j] == cards[i]:
            first_time = False
    if first_time:
        times = 0
        for j in range(n):
            if cards[j] == cards[i]:
                times += 1
        if times >= 2:
            repeated += 1
```

Ye sahi hai, par ye cards ke har jode ko milata hai: lagbhag `n^2` kadam. 10^5 cards wale ek din par ye 10^10 kadam hain. Bahut zyada dheema.

### Optimal

Ek global array `cnt` rakho jiska size 10^6 + 1 ho. Har card par: `cnt[card] += 1`, aur agar `cnt[card] == 2`, to jawab me 1 jodo. Din ke baad cards ki wahi list dobara chalo aur `cnt[card] = 0` karo. Sirf wahi boxes saaf hote hain jinhe is din ne chhua, isliye safai ka kharcha `n` hai, 10^6 nahi.

Chalo sample ke din 1 par haath se chalate hain, index 0 se shuru karke:

- Index 0: card 4, `cnt[4] = 1`.
- Index 1: card 7, `cnt[7] = 1`.
- Index 2: card 4, `cnt[4] = 2`. Ye abhi 2 bana, to `repeated = 1`.
- Index 3: card 9, `cnt[9] = 1`.
- Index 4: card 7, `cnt[7] = 2`, to `repeated = 2`.
- Index 5: card 4, `cnt[4] = 3`. 2 ke barabar nahi, to koi badlav nahi.
- `2` print karo, phir boxes 4, 7, 9 wapas 0 karo.

Ek galat mod jo dekhne layak hai: pehli koshish me log har baar 1 jod dete hain jab `cnt[card] >= 2` ho. Din 1 par ye card 4 ko do baar ginta hai (ginti 2 aur 3 par) aur `3` print karta hai. **Seekh: jab "kitni alag cheezein" ginni hon, to har cheez ek baar gino, theek usi pal jab wo shart poori kare.**

Doosra galat mod: har din ke baad `for v in range(10**6 + 1): cnt[v] = 0` se har box saaf karna, ya dinon wale loop ke andar naya array banana. Ye sahi hai, par `2·10^4` dinon ke saath ye `2·10^10` boxes chhoota hai. **Seekh: jo use kiya wahi reset karo, jo kuch tumhare paas hai wo sab nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya array ka size 10^6 + 1 hai, taaki box 1000000 maujood ho? Haan.
- Kya test `== 2` hai, `>= 2` nahi? Haan.
- Kya hum din ke cards ek list me rakhte hain, taaki unke boxes saaf kar sakein? Haan.
- Kya agle din se pehle har chhua hua box wapas 0 hai? Haan.
- Kya array global (C++) ya static (Java) hai, taaki har din dobara na bane? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har baar jab koi box 2 tak pahunchta hai, aur har print hua jawab.

[[visual:ration-card-queue-dry-run]]

### Time complexity kya hai?

Har card ek baar gina jaata hai aur ek baar saaf hota hai, isliye Time complexity har din ki `O(n)` hai aur poore input ki `O(2·10^5)`. Bada array shuru me ek hi baar banta hai.

### Space complexity kya hai?

Count array ke liye `O(10^6)`, aur ek din ke cards.

### Dilchasp observations

- "Har value ek baar gino" ban jaata hai "box ke 2 banne ke pal par gino". Boxes par doosri walk ki zaroorat nahi.
- Cards ki list hi saaf karne wale boxes ki list ka kaam karti hai.
- `t` ki constraint ek hint hai: ye batati hai ki har din ka kaam 10^6 par nirbhar nahi hona chahiye.

### Aam galtiyan

- Dinon ke beech reset nahi, to pehle din ka card dohraata hua dikhta hai.
- `>= 2` likhna, jo extra copies bhi gin leta hai.
- Har din poora array saaf karna, jo kai dinon par bahut dheema hai.

### Hamare tests kin edge cases ko jaanchte hain

Paanch baar dohraata card, do din jo wahi cards ek-ek baar share karte hain, teen ek-card wale din jinme wahi card hai, aisa din jisme har card ek jode me hai, sabse bada card number, `2·10^4` chhote din aur 10^5 cards wala ek din.

### Interview follow-ups

- "Dohraane wale card numbers badhte kram me print karo." Aakhir me boxes par 1 se 10^6 tak ek baar chalo, ya repeats ek list me rakho aur S3 me unhe sort karna seekho.
- "Card numbers 10^12 tak jaate hain." Tab count array bahut bada hai; uske liye map chahiye, jo aage ke stage me aata hai.

**Reflection naye idea ko purane se jodta hai: ye frequency chapter ka count array hai, aur saath me har test ka reset niyam jo humne apni mistake diary me likha.**
