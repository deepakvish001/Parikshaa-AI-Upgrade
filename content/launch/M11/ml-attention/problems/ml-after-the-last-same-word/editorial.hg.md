## Samasya

**Chaar matrices aisi chuno ki ek tay layer sabse nazdeek ka pichhla wahi word dhoondhe aur uske baad wala word copy kare.**

```text
Input           Output
1               1 2 3 2 0 0
4 6 1
6 1 2 3 1 0 1
```

Jagah 5 par word 1 hai. Jagah 1 aur 4 kisi 1 ke turant baad aati hain; jagah 4 baad wali hai aur uspar 0 hai, isliye guess 0 hai.

## Samasya samjho

- Chahiye wo jagah jo purane word ke **baad** hai, aur uska pichhla word mera word hai.
- Wo jagah kabhi mujhse aage nahi hoti, isliye mask use rokta nahi, chahe wo meri apni jagah ho.
- Matrices sirf `words` aur `longest` par tiki hain.

> **Note:** Trained language models mein do heads ki aisi jodi apne aap ban jaati hai. Pehle ki ek layer har jagah par pichhla word likhti hai; yahan table mein wo pehle se hai.

## Hal tak pahuncho

### Example 1: paanch jagah

"a b a c a" lo, har jagah ke liye bonus 6 aur match ki keemat 30, divide hone ke baad. Aakhri "a" ke liye jagah 1 aur 3 se pehle "a" hai: 36 aur 48. Baaki ke 0, 12 aur 24 hain. Jagah 3 jeetti hai aur uspar "c" hai.

**Kyun ye example?** Isse numbers ke dono kaam dikhte hain: 30 yahan har bonus se bada hai, aur 6 ka kadam jeetne wale ko jagah 1 se kareeb 160,000 guna bhaari banata hai.

### Brute force

Khel ko loop se seedha khelna aasaan hai, par yahan sirf chaar matrices aur ek tay layer ki ijaazat hai.

### Optimal

Query mein apna word ek bade number ke saath rakho aur ek extra 1. Key mein apna pichhla word rakho aur extra column mein `step` guna jagah ka bonus. Tab score match plus bonus hai. `step` agar $\sqrt{d}$ ka 6 guna ho to har pichhla match agle se kareeb 400 guna halka hai, isliye sab milkar bhi jeetne wale se bahut neeche rehte hain. Match ki keemat `longest` steps ho to bina match wali koi jagah nahi jeet sakti. Match na ho to sabse baad wali jagah, yaani meri apni, jeetti hai. Value us jagah ka apna word le jaati hai, aur $W_{O}$ use aage de deta hai.

## Code likho

Input padho, `wire_layer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(D · words) to fill the matrices hai aur extra space O(D · words) hai.

Aam galti: Match ko ek fixed keemat dena. Chhote texts mein chalta hai, par baad wali jagah ka bonus usse bada ho jaaye to galat ho jaata hai.

**Pichhle word par match karo, jagah se tie todo, aur wahan khada word copy karo.**
