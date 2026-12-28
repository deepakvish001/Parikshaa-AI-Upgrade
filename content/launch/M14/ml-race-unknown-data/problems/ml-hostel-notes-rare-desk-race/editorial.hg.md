## Samasya

**Pichhle saal ke notes se seekho ki naya note kis desk ka hai, itna achha ki desks ka mean F1 kam se kam 0.7 ho.**

```text
Input                                                                          Output
1                                                                              1 0 0 1 0 1
4 1 12 2 6
0 jomuko buka mepa nomebe geki gete kakuti riso tudo mepa pikedi poba nomebe
0 gulu gulu sago nomebe gulu mepa jomuko sago
1 gibi gete sago gete mepa meso gada noda noda jejoka gete
0 gulu poba mepa tudo geki poba sago gulu biladu riso biladu buka
1 kugala ripo noda biladu tode ripo ripo
0 dani tere kakuti suji poba mepa sago nomebe
1 ripo pikedi komape pibe meko biladu sakujo kugala meko kisi
0 nomebe jomuko gulu poba buka mepa kisi leso buka tere gulu gulu
1 kugala noda biladu meko kato sakujo kugala
0 geki sebore nomebe buka beku pibe poba
0 tudo beku pibe tibi bike sebore
0 sojo poba sojo buka sago mepa gulu nomebe mepa biladu tudo buka buka
kato gada kato gada kugala tode jaleko pesi
buka sebore meso kato gimu biladu tibi tudo
poba lubi kato buka gulu buka potige sago gada buka sago gulu riso mepa
komape tode meko komape tode kugala kisi jejoka noda sebore noda kato
mepa gulu gulu gulu lubi ripo
kato noda biladu noda kato jomuko tode kato bita mepa gete
```

Har desk ke words chhe naye notes ko poori tarah alag kar dete hain, isliye har F1 1 hai.

## Samasya samjho

- Score mein har desk ka wazan barabar hai, vyast ho ya shaant.
- Code words ka koi matlab nahi; sirf har desk par unki ginti kaam ki hai.
- Jo word pehle kabhi nahi dikha use chhod sakte ho: wo kisi desk ke baare mein kuch nahi kehta.

> **Note:** Saare notes sabse vyast desk ko bhejna aksar aadhe se zyada baar sahi hota hai, phir bhi 5 desks par score lagbhag 0.15 hi aata hai.

## Hal tak pahuncho

### Example 1: ek word, do desks

Mess ke 100 words mein "nani" 4 baar hai, lights desk ke 10 words mein "nani" 2 baar. Raw ginti se mess jeetta hai, 4 aur 2. Hisse se lights jeetti hai, 0.2 aur 0.04.

**Kyun ye example?** Isse dikhta hai ki shaant desk ko hisse kyun chahiye: uski ginti chhoti sirf isliye hai ki uska text kam hai.

### Brute force

Har word ko uski rarity se tolo, desk ke notes ka average lo aur dishayen compare karo. Ye bhi achha tareeka hai aur bar paar karta hai.

### Optimal

Har desk par har word gino aur har ginti mein 0.2 jodo, taaki anjaana word desk ka chance ghataye par khatm na kare. Desk ke total se bhaag do aur log lo. Desk par note ka mark uske words ka sum hai, saath mein desk ke notes ke hisse ka log. Roz ke words har desk mein lagbhag barabar judte hain, isliye apne aap kat jaate hain.

## Code likho

Input padho, `route_notes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(words · k) hai aur extra space O(vocabulary · k) hai.

Aam galti: Har ginti mein poora 1 jodna. 60 words wali desk aur 200 ki vocabulary mein jodi hui ginti asli ginti se bhaari ho jaati hai aur desk ke apne words dab jaate hain.

**Hisse compare karo, zero ko thoda naram karo, aur sabse chhoti class ka score pehle dekho.**
