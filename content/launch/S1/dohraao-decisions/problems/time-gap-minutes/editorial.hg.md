## Samasya

**24 ghante wali ghadi par ek start time `h1:m1` aur ek end time `h2:m2`. Agar end time start time se pehle hai, ya uske barabar hai, to end agle din hai. Start se end tak ke minutes chhapo.**

```text
Input:  22 30 6 15
Output: 465
```

2 times ko ghatana aasaan hai jab dono ek hi din ke hon. Dilchasp hissa decision hai: end kab agle din ka hota hai? Night shifts ise asli banati hain. 22:30 se 6:15 tak ki shift 465 minutes hai, "minus 975" nahi. Aur jo shift 9:00 par shuru aur khatam hoti hai, wo poori 24 ghante ki duty hai, yaani 1440 minutes, 0 nahi.

## Samasya samjho

**Input.** Ek line me 4 poore numbers `h1 m1 h2 m2`. Starter ne unhe pehle se padh liya hai.

- Kya end hour start hour se chhota ho sakta hai? **Haan.** Wo overnight shift hai.
- Kya hours barabar hon aur minutes peeche jaayein, ye ho sakta hai? **Haan.** 10:50 se 10:20 bhi overnight hai: 1410 minutes.
- Agar dono times same hon to? **To wo poora din hai: 1440 minutes.** Statement yahi kehta hai, isliye jawab kabhi 0 nahi hota.
- Sabse bada jawab kya hai? **1440.** Sabse chhota 1 hai, jaise 23:59 se 0:00.

**Output.** Ek poora number: start se end tak ke minutes.

**Process.** Har time ko "midnight ke baad ke minutes" me badlo. Tay karo ki end agle din hai ya nahi. Phir ghatao.

> **Note:** 2 times ko pehle hours se aur phir minutes se compare karna aasaani se galat ho jaata hai. Har time ko minutes ke 1 number, `h * 60 + m`, me badlo, aur un 2 numbers ko ek baar compare karo.

## Hal tak pahuncho

Chalo din ko 0 se 1439 minutes tak ki ek line ki tarah banate hain, aur start aur end mark karte hain.

**Udaharan 1:** `22 30 6 15` → `465`

Kyun ye example? Ye pehla sample hai, ek overnight shift. Start hai `22 * 60 + 30 = 1350`. End hai `6 * 60 + 15 = 375`. Kyunki 375 <= 1350, end kal hai, isliye asal me wo `375 + 1440 = 1815` hai. Gap hai `1815 - 1350 = 465`. Agle din wale rule ke bina code -975 chhapta hai.

**Udaharan 2:** `8 45 17 20` → `515`

Kyun ye example? Ye doosra sample hai, din ki shift. Start 525 hai, end 1040 hai, aur end baad me hai, isliye aaj hi hai. Gap 515 hai.

**Udaharan 3:** `9 0 9 0` → `1440`

Kyun ye example? Barabar times. 540 <= 540 true hai, isliye end agle din chala jaata hai: `540 + 1440 - 540 = 1440`. Jo code `end < start` check karta hai, wo ise usi din rakhta hai aur 0 chhapta hai.

**Udaharan 4:** `10 50 10 20` → `1410`

Kyun ye example? Hours barabar hain, par end minute pehle hai. Minutes me: start 650, end 620, aur 620 <= 650, isliye ye kal hai. Jo code sirf hours dekhta hai, wo ise chook jaata hai aur -30 chhapta hai.

**Observations.**

- Minutes me badalne ke baad sirf 2 cases hain: `end > start` (usi din) aur `end <= start` (agle din).
- Agle din jaane ka matlab hai end me 1440 jodna, kyunki ek din me `24 * 60 = 1440` minutes hote hain.
- Jawab hamesha 1 se 1440 tak hai, isliye `int` kaafi se zyada hai.
- Default-then-override shakal fit hoti hai: `end` ko waisa hi rakho, aur zaroorat ho to ek `if` se badlo.

### Brute force

Deewar ki ghadi ki tarah chalo. `h1:m1` se shuru karo, 1 minute ek baar me aage badho, aur gino, jab tak ghadi `h2:m2` na dikhaye. Hamesha kam se kam ek baar badho, taaki barabar times poora din ginein:

```text
h ← h1, m ← m1, count ← 0
REPEAT:
    m ← m + 1
    IF m = 60: m ← 0, h ← h + 1
    IF h = 24: h ← 0
    count ← count + 1
UNTIL h = h2 AND m = m2
PRINT count
```

Ye bina soche har case sambhal leta hai, jo ise bahut accha checker banata hai. Par ise 1440 tak steps aur ek loop chahiye, jo agle module me aata hai.

### Optimal

```text
READ h1, m1, h2, m2
start ← h1 * 60 + m1
end   ← h2 * 60 + m2
IF end <= start:
    end ← end + 1440
PRINT end - start
```

**Ek galat mod: agle din ka rule nahi.** Sirf `end - start` chhapna har din ki shift ke liye chalta hai. Night shift ke liye ye negative hai: 375 - 1350 hai -975. Minutes kabhi negative nahi ho sakte, isliye jawab badalna chahiye.

**Ek aur galat mod: `<=` ki jagah `<`.** `if (end < start)` likhna overnight shift sambhal leta hai par barabar times nahi. `9 0 9 0` ke liye end aaj hi rehta hai aur jawab 0 hai. Statement kehta hai barabar times matlab 24 ghante.

> **Note:** "Pehle, ya barabar" ek `<=` hai. Jab bhi rule me "ya barabar" shabd ho, edge value aksar test hoti hai. Code se pehle wo input likh lo.

**Teesra galat mod: sirf hours se decide karna.** `gap = (h2 - h1) * 60 + (m2 - m1)` likhna arithmetic ki tarah theek hai, aur ye `end - start` ke barabar hai. Par `h2 < h1` se "agla din" decide karna barabar hours wala wo case chook jaata hai jahan minutes peeche jaate hain. 10:50 se 10:20 me `h2 == h1` hai, isliye koi din nahi judta, aur jawab -30 hai.

## Code likho

Submit se pehle ye check karo:

- Kya tum dono times ko `h * 60 + m` se minutes me badalte ho?
- Kya agle din wala check `end <= start` hai, `<=` ke saath?
- Kya tum bilkul 1440 jodte ho, aur end me, start me nahi?
- Kya tumhare test inputs ke liye jawab hamesha 1 aur 1440 ke beech hai?
- Kya tum sirf number chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `22 30 6 15`, par dry-run karte hain.

[[visual:gap-dry-run]]

| Step | start | end | gap |
|---|---|---|---|
| start | 1350 | – | – |
| end | 1350 | 375 | – |
| wrap | 1350 | 1815 | – |
| gap | 1350 | 1815 | 465 |

375, 1350 se zyada nahi hai, isliye end agle din ka hai aur 1815 ban jaata hai. Gap 465 minutes hai, yaani 7 ghante aur 45 minutes.

**Time complexity (samay) kya hai?** O(1): 2 guna, 1 comparison aur 1 ghatana. Brute force sabse bure case me O(1440) hai: phir bhi tez, par wo kaam 1 minute ek baar me karta hai.

**Space complexity kya hai?** O(1): kuch `int` boxes.

**Dilchasp observations.**

- Yahi rule `%` se bhi likha ja sakta hai: `(end - start + 1440) % 1440` gap deta hai, par barabar times ke liye 0 deta hai. Us 0 ko 1440 banane ke liye phir bhi ek `if` chahiye.
- C, C++ aur Java me negative number ke saath `%` negative nateeja deta hai, isliye `+ 1440` ke bina `(end - start) % 1440` night shifts ke liye galat hai.
- Time ko minutes ke ek number me badalna wahi trick hai jo date ko day number me badalna: kai hisson ki jagah ek number compare karo.

**Aam galtiyan.**

- Agle din wala case bhool jaana, jisse night shifts negative ho jaati hain.
- `<=` ki jagah `<`, jisse barabar times 0 dete hain.
- Agla din sirf hours se decide karna.
- 1440 ko end ki jagah start me jodna, jisse gap aur negative ho jaata hai.
- 1440 ki jagah 24 jodna: wo hours hain, minutes nahi.

> **Note:** Midnight ke dono taraf aur start time ke dono taraf test karo: `23 59 0 0` (1 minute), `0 0 23 59` (1439), barabar times (1440), aur same hour ke saath pehle wala minute.

**Related problems.** `sort-three-numbers` `if`s aur swaps se tab tak decide karta hai jab tak values order me na aa jaayein. `cheapest-data-plan` kuch prices compare karta hai aur sabse acchi chunta hai.

**Interview follow-up.** Agar shift 1 din se zyada chal sakti, aur input beech ke poore dinon ki ginti `d` bhi deta? To jawab wahi gap plus `d * 1440` hai, par tabhi jab tum tay kar lo ki barabar times ka matlab kya hai. Pehle rule likho, phir code.

**Midnight paar kar sakne wale time gap ke liye dono times ko minutes me badlo, `end <= start` ho to end me 1440 jodo, aur phir ghatao.**
