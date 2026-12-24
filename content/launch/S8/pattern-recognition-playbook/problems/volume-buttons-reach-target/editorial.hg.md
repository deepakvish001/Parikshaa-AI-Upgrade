## Samasya

**Kharab level chhue bina speaker ko level `s` se `t` tak le jaane ke sabse kam presses batao.**

```text
Input          Output
10 2 7 4 3 1   5
6
```

Sample 1 me level 6 kharab hai, to level 2 se Up mana hai. Search baaki presses ek-ek level karke aazmati hai aur pehli baar 7, 5 presses me milta hai: 0, 4, 8, 10, 7.

## Samasya samjho

- Up aur Down fail hone ke bajaye dono siron par ruk jaate hain.
- Half neeche round karta hai.
- Kharab level par kabhi utarna nahi hai.

> **Note:** Har press ki keemat ek hai, button koi bhi ho. Isliye koi level pehli baar milna hi sabse chhota raasta hai.

## Hal tak pahuncho

### Example 1: ek kharab level wala chhota speaker

`M = 8`, `s = 1`, `t = 6`, `a = 3`, `b = 1` aur level 7 kharab lo. Ek press se 4 aur 0 milte hain. Do presses se 3 aur 2. Teen presses se 6 milta hai, 3 se Up dabakar. Jawab 3 hai.

**Kyun ye example?** Pehla idea, lagaatar upar jaana, kharab level 7 se takrata hai, to search ko doosra raasta dhundhna padta hai.

### Brute force

1, 2, 3 presses me pahunch wale levels ka set har baar dobara banao. Raasta 100000 presses lamba ho to karib 5 billion checks lagte hain.

### Optimal

Levels jagah hain aur buttons raaste. `s` se 0 presses ke saath shuru karo. Levels ko queue se usi kram me lo jisme wo mile. Teeno buttons ke liye, naya level kharab na ho aur pehle na mila ho, to use ek press zyada do aur queue me daalo. Har level ek hi baar aata hai, to kaam `M` ke barabar hai.

## Code likho

Input padho, `fewestPresses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:volume-buttons-reach-target-run]]

Time complexity O(M) hai aur extra space O(M) hai.

Aam galti: wo button dabana jo `t` ke sabse paas lage. Target se door ek step aksar sabse chhote raaste ka hissa hota hai.

**Barabar keemat wali sabse kam chaalein matlab breadth-first search, chahe graph dikhe ya nahi.**
