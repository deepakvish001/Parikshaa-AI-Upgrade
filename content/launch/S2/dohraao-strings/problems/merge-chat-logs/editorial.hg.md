## Samasya

**Do chat logs, dono pehle se time ke kram me. Har line `HH:MM name message` hai. Saari lines ka ek log time ke kram me print karo. Same time par pehle log ki line pehle aati hai.**

```text
Input                               Output
3 3                                 09:05 papa good morning sab ko
09:05 papa good morning sab ko      09:10 dadi jai shri krishna
09:30 riya kal school band hai      09:30 riya kal school band hai
10:15 mummy lunch me rajma chawal   09:30 chintu ok ok
09:10 dadi jai shri krishna         10:15 mummy lunch me rajma chawal
09:30 chintu ok ok                  11:00 dadi photo bhejo
11:00 dadi photo bhejo
```

`3 3` ke baad ki pehli teen lines pehla log hain, aakhri teen doosra log. Riya aur Chintu dono ne `09:30` par likha, aur Riya ki line pehle log se hai, to wo pehle aati hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. "Har log pehle se time ke kram me hai" clue hai. Do lists jo dono kram me hon, do indices se jodi ja sakti hain, har list ke liye ek, bina kisi sorting ke.

Chalo statement ko uske **key hisson** me todte hain:

- Pehli line me `n` aur `m` hain: **pehle** aur **doosre** log ki lines ki ginti.
- Har log line `HH:MM name message` hai. **Time** hamesha **pehle 5 characters** hain.
- **Message line ka baaki hissa hai**, apne spaces ke saath. Hum kabhi line nahi badalte; sirf poori lines ka **kram** tay karte hain.
- Har log **pehle se time ke kram me** hai, aur same times aa sakte hain.
- **Same time** par **pehle log** ki line **doosre log** ki line se pehle jaati hai.
- Ek log **khaali** ho sakta hai (`n = 0` ya `m = 0`).

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
vector<string> mergeLogs(const vector<string>& a, const vector<string>& b) {
    // i walks the first log, j walks the second
    // while both have lines left: write the earlier one and move its index
    // then copy what is left of either log
}

int main() {
    // read n and m, eat the rest of that line
    // read n whole lines into a, then m whole lines into b
    // print mergeLogs(a, b), one line each
    return 0;
}
```

Loop ke andar ka code abhi nahi pata, par ye pata hai ki input poori lines ki do lists hain, aur output wahi lines naye kram me.

### Lines ke baare me sawaal

- Kya time me hamesha ghante ke do aur minute ke do digits hain? **Haan**. `9:05` ko `09:05` likha jaata hai.
- Kya message me kai words ho sakte hain? **Haan**, aur sab print hone chahiye.
- Kya line space se shuru ya khatam ho sakti hai? **Nahi**. Ye zaroori hai kyunki kuch judges lines trim karte hain.
- Kya log khaali ho sakta hai? **Haan**, tab jawab doosra log jaisa ka taisa hai.

### Kram ke baare me sawaal

- Kya **ek hi** log ki do lines ka time same ho sakta hai? **Haan**. Wo apna kram rakhti hain.
- Kya pehle log ki line aur doosre log ki line ka time same ho sakta hai? **Haan**, aur pehle log ki line pehle jaati hai.
- Kitni lines ho sakti hain? **Har log me `2·10^4` tak, aur kul milakar zyada se zyada `4·10^5` characters.** To output bada hai, aur hum use end me ek baar print karte hain.

> **Note:** Bade output ke liye sab kuch ek string (C++) ya ek `StringBuilder` (Java) me jama karo aur ek baar print karo, `'\n'` ke saath, `endl` nahi. Har line flush ke saath print karna itna dheema ho sakta hai ki fail ho jaaye.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
first:  09:05 papa ...      second: 09:10 dadi ...
        09:30 riya ...              09:30 chintu ...
->  09:05 papa, 09:10 dadi, 09:30 riya, 09:30 chintu
```

**Kyun ye example?** Lines baari-baari aati hain, aur ek tie hai. Ye normal chunaav aur tie ka niyam dono jaanchta hai.

```text
first:  23:59 raju ...      second: 00:00 meena ...
                                    23:59 sonu ...
                                    23:59 meena ...
->  00:00 meena, 23:59 raju, 23:59 sonu, 23:59 meena
```

**Kyun ye example?** Pehle log me sirf ek line hai, aur doosre log ki do lines ka time usi ke barabar hai. Raju ki line ke baad pehla log **khaali** hai, aur doosre log ki bachi do lines phir bhi print honi chahiye.

```text
first:  (empty)             second: 08:00 nana ...
->  08:00 nana ...
```

**Kyun ye example?** Ek log shuru se khaali hai. Do lines milane wala loop kabhi nahi chalta, aur saara kaam bacha hissa copy karne me hai.

Haath se chalane ke liye hum pehla sample lenge. Isme baari-baari, ek tie, aur ek log jo pehle khatam hota hai, sab hai.

```text
09:05 papa 09:30 pe milte hain   ->  time is 09:05, the message is "09:30 pe milte hain"
```

**Kyun ye example?** Message khud ek time se shuru hota hai. Line ka time sirf uske **pehle 5 characters** hain; naam ke baad jo kuch hai wo message ka hai. Jo code line me "koi time" dhoondhta hai, wo galat wala utha sakta hai.

Kuch observations:

- Sabse pehli line **do me se kisi ek log ki pehli line** hai: har log apni sabse pehli line se shuru hota hai.
- Wo line likhne ke baad, bache hisse ke liye phir yahi sach hai. To hum hamesha sirf **har log ki agli line** milate hain: do lines, sab nahi.
- Kyunki time ki **width fixed** hai, aage zeros ke saath, 5 characters ko **text** ki tarah milana wahi kram deta hai jo times milana. Text me `09:30 < 10:15`, aur text me `09:05 < 09:30`. Left se digit-dar-digit milana theek wahi hai jaise dictionary order kaam karta hai.
- Message kabhi dekha nahi jaata, sirf saath le jaaya jaata hai. To har line ko padhne se print tak **ek string** ki tarah rakhna chahiye.

### Brute force

Ek seedha idea jisme koi chaalaaki nahi: din me sirf `1440` minutes hain. `00:00` se `23:59` tak har minute par chalo. Har minute ke liye pehle log ki us time wali har line likho, phir doosre log ki us time wali har line.

```python
for minute in range(1440):
    stamp = f"{minute // 60:02d}:{minute % 60:02d}"
    for s in a:
        if s[:5] == stamp:
            out.append(s)
    for s in b:
        if s[:5] == stamp:
            out.append(s)
```

Ye sahi hai. Tie ka niyam maana jaata hai, kyunki har minute ke liye hum doosre se pehle pehla log dekhte hain. Ek log ki same time wali lines apna kram rakhti hain, kyunki har log upar se scan hota hai.

Chalo pehle sample par haath se chalate hain, sirf un minutes ke liye jinme lines hain:

- `09:05`: pehle log me Papa ki line hai. Likho.
- `09:10`: sirf doosre log me line hai, Dadi ki.
- `09:30`: pehle log me Riya ki line, phir doosre log me Chintu ki. Riya pehle.
- `10:15`: Mummy ki line. `11:00`: Dadi ki doosri line.

Output milta hai. Par kitna kaam hai? `1440` minutes me se har ek ke liye hum saari `n + m` lines scan karte hain. `4·10^4` lines ke saath ye lagbhag `5.8·10^7` checks hain, har ek 5 characters milata hai. C++ me shayad paas ho jaaye; Python me bahut dheema hai. Aur zyaadatar checks barbaad hain: zyaadatar minutes me koi line milti hi nahi.

Barbaadi kahan hai? Hum poora log baar-baar scan karte hain, par log **pehle se kram me** hai. Jab hum minute `10:15` par hain, to Riya ki `09:30` tak ki har line pehle hi likhi ja chuki hai. Unhe dobara dekhne ki zaroorat nahi.

### Optimal

To chalo har log ke liye ek index rakhein: pehle log ki agli bina likhi line ke liye `i`, aur doosre ke liye `j`. Har kadam par `a[i]` aur `b[j]` ke times milao, pehle wali line likho, aur sirf uska index aage badhao.

```python
while i < len(a) and j < len(b):
    ta = a[i][:5]
    tb = b[j][:5]
    if ta <= tb:
        merged.append(a[i])
        i += 1
    else:
        merged.append(b[j])
        j += 1
```

`<=` hi tie ka niyam hai: jab times barabar hon, to pehle log ki line pehle jaati hai. Jab ek log khatam ho jaata hai, loop ruk jaata hai. Doosre log me bachi lines ab tak likhi har cheez se baad ki hain, to unhe waisa hi copy karte hain:

```python
while i < len(a):
    merged.append(a[i])
    i += 1
while j < len(b):
    merged.append(b[j])
    j += 1
```

In do loops me se sirf ek kaam karta hai, kyunki pehla loop tab khatam hua jab ek log khatam hua.

Chalo pehle sample par haath se chalate hain, `i = 0` aur `j = 0` se shuru karke:

- `ta = 09:05`, `tb = 09:10`. `09:05 <= 09:10`, to Papa ki line likho. `i = 1`.
- `ta = 09:30`, `tb = 09:10`. `<=` nahi, to Dadi ki line likho. `j = 1`.
- `ta = 09:30`, `tb = 09:30`. Barabar, aur `<=` true hai, to pehle Riya ki line likho. `i = 2`.
- `ta = 10:15`, `tb = 09:30`. Chintu ki line likho. `j = 2`.
- `ta = 10:15`, `tb = 11:00`. Mummy ki line likho. `i = 3`, aur pehla log khatam.
- Doosre log ka bacha hissa copy karo: Dadi ki `11:00` wali line.

Chhe lines, expected kram me.

Ye hamesha sahi kyun hai, sirf is sample par nahi? Dekho har kadam ke baad kya sach rehta hai: har likhi ja chuki line, har bina likhi line se **baad ki nahi** hai. Shuru me kuch likha nahi, to ye sach hai. Har kadam par hum `a[i]` aur `b[j]` me chhoti wali likhte hain. Pehle log ki baaki har bina likhi line kam se kam `a[i]` hai, kyunki wo log kram me hai, aur doosre log ke liye bhi yahi sach hai. To jo line hum likhte hain wo bachi kisi bhi line se baad ki nahi, aur niyam sach rehta hai. Ties ka kram bhi bana rehta hai: ek log ke andar hum kabhi kisi line ko nahi laanghte, aur dono logs ke beech `<=` pehle log ki line pehle bhejta hai. Jab loop khatam hota hai, copy loops sirf aur baad ki lines jodte hain.

Ye kitna kaam hai? Har kadam ek line likhta hai aur ek index aage badhata hai. Koi index kabhi peeche nahi jaata. To theek `n + m` kadam hain, har ek 5 characters milata hai: `O(n + m)` tulna, aur `L` characters padhne-print karne ke liye `O(L)`.

> **Note:** C++ me `a[i].substr(0, 5)` index 0 se **shuru** karke 5 characters leta hai: doosra number **length** hai. Java me `a[i].substring(0, 5)` index 5 se **pehle** ruk jaata hai: doosra number **end** hai. Yahan dono same 5 characters dete hain, par doosre numbers ke saath alag hote hain. Ye strings basics chapter ka ek classic jaal hai.

Text ki jagah hum har time ko minutes me bhi badal sakte hain: `(h1 − '0') · 10 + (h2 − '0')` ghante, guna `60`, plus minutes. Ye kisi bhi format ke saath chalta hai aur jab width fixed na ho tab achhi aadat hai. Yahan dono tareeke same kram dete hain, aur text wali tulna chhoti hai.

Ek galat raasta dekhne laayak hai: jisne `split` bahut use kiya hai wo har line ko `line.split()` se teen hisson me padhta hai, `time`, `name` aur `msg`. Ye saaf lagta hai. Par `split()` message ko **har** space par kaat deta hai, to `msg` sirf uska pehla word hai, aur `good morning sab ko` `good` ban kar print hota hai. **Seekh: jab statement "line ka baaki hissa" kahe, to poori lines padho aur poori rakho. Sirf wo hissa alag karo jo chahiye, yahan pehle 5 characters.**

Doosra galat raasta: merge loop me `<=` ki jagah `<`. Ye bina tie wale har test ko paas karta hai, aur phir Riya se pehle Chintu likh deta hai. **Seekh: merge ki har tulna ek tie ka niyam bhi hai. Use statement se tay karo, aadat se nahi.**

Teesra: do copy loops bhool jaana. Code tab paas hota hai jab dono logs lagbhag saath khatam hon, warna lambe log ki aakhri lines kho deta hai.

Chalo jo mila uska recap karte hain:

1. Merged log ki agli line hamesha do me se kisi ek log ki agli line hai.
2. Fixed-width times text ki tarah sahi milte hain, to pehle 5 characters kaafi hain.
3. `<=` tie par pehla log pehle rakhta hai, aur loop ke baad ek log ka bacha hissa copy hota hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- `cin >> n >> m` ke baad kya pehle `getline` se pehle us line ka bacha hissa khaate hain? Haan. Java me hamari `In` class ka `nextLine()` agli line se shuru hota hai.
- Kya har log line poori padhte hain, `getline` ya `nextLine()` se? Haan.
- Kya tulna `<=` hai, taaki tie par pehla log jeete? Haan.
- Kya loop ke baad **dono** logs ka bacha hissa copy karte hain? Haan, do chhote loops.
- Kya output jama karke ek baar print karte hain? Haan.
- Kya code `n = 0` ya `m = 0` par chalta hai? Haan: pehla loop nahi chalta, aur ek copy loop sab print kar deta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har kadam par mile do times, kaunsi line jaati hai, aur end ka copy.

[[visual:merge-chat-logs-dry-run]]

### Time complexity kya hai?

Har kadam ek line likhta hai aur `i` ya `j` ko ek baar aage badhata hai, to `n + m` kadam hain, har ek me tay kaam. Padhne aur print ke saath, kul `L` characters ke liye Time complexity `O(n + m + L)` hai. Brute force `O(1440 · (n + m))` tha.

### Space complexity kya hai?

Dono logs aur merged output rakhne ke liye `O(L)`.

### Dilchasp observations

- Merge kabhi sort nahi karta. Wo is baat ka fayda uthata hai ki har log pehle se kram me hai, jo statement ka ek mazboot vaada hai.
- Tie ka niyam ek character me rehta hai: `<=` ya `<`.
- Aage zeros wala fixed-width text numbers ki tarah kram me aata hai. Aage zeros ke bina (`9:05`), text kram `9:05` ko `10:15` ke baad rakhta.
- Har line ko ek string rakhne ka matlab message, apne saare spaces ke saath, kabhi kharaab nahi ho sakta.
- Yahi do-index merge kinhi bhi do kram wali lists par chalta hai: marks, prices, roll numbers. Sirf tulna badalti hai.

### Tests har galat idea ko kaise pakadte hain

- Line todna har us message me words kho deta hai jo ek word se lamba ho, jo lagbhag har test hai.
- `<=` ki jagah `<` pehle sample par aur bahut same times se bane tests par fail hota hai.
- Bacha hissa bhoolna tab fail hota hai jab ek log pehle khatam ho, jaise wo tests jinme ek log ki har line doosre se pehle aati hai.

### Aam galtiyan

- Har line ko hisson me todna aur message ka sirf pehla word print karna.
- `<` lagana, jisse tie par doosra log jeetta hai.
- Ek log me bachi lines copy karna bhoolna.
- `cin >> m` ke turant baad bina bacha hissa khaaye `getline` bulana.
- Saari `n + m` lines ko time se aise sort se sort karna jo stable nahi, jo same time wali lines ki jagah badal sakta hai.

### Edge cases jo hamare tests jaanchte hain

Khaali pehla log, khaali doosra log, kul ek line, ek log ki har line doosre se pehle, har line baad me, dono logs ke beech aur ek log ke andar bahut same times, kai words aur double spaces wale messages, `00:00` aur `23:59`, aur lagbhag `4·10^5` characters ki chat.

### Interview follow-ups

- "Agar `k` logs hote?" Unhe do-do karke merge karo, ya `k` indices rakho aur har kadam par `k` lines me se sabse pehli chuno.
- "Agar times fixed width ke na hote, jaise `9:05`?" Milane se pehle har time ko minutes me badlo.
- "Agar har log kram me na hota?" Tab merge kaafi nahi; sort karna padega, jo stage S3 me aata hai.
- "Kya memory bacha sakte ho?" Haan: pehle `merged` list banane ki jagah har line ko chunte hi output buffer me likh do.

**Reflection nayi seekh ko purane idea se jodta hai: do lists par chalte do indices wahi chaal hai jo ek word par dono siron se chalte do indices, aur "line ka baaki hissa" padhna strings module ka getline wala sabak hai.**
