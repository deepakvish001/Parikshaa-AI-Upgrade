## Samasya

**Wo ek route batao jo lagataar sabse zyada minutes tak khula rehta hai.**

```text
Input      Output
4 4        6
1 2 1 6
2 4 5 20
1 3 3 9
3 4 2 8
```

Jagah 3 wale route ka latest opening 3 aur earliest closing 8 hai, to wo 6 minutes chalta hai. Koi aur route isse behtar nahi.

## Samasya samjho

- Route apne sabse bade `l` se apne sabse chhote `r` tak chalta hai.
- Poore stretch me wahi route use hona chahiye.
- Agar ye do times ek doosre ko paar kar jaayein, to route kabhi nahi chalta.

> **Note:** Har jagah par ek hi best window rakhne wali search fail hoti hai, kyunki abhi lambi window agle corridor se buri tarah kat sakti hai, aur chhoti bach jaati hai.

## Hal tak pahuncho

### Example 1: alag opening times wale do routes

Corridor 1-2 khula 4 se 20, 2-3 khula 1 se 9, aur seedha corridor 1-3 khula 8 se 11. Start 4 par 1-2 aur 2-3 dono sire jodte hain aur sabse pehle 9 par band hote hain: 6 minutes. Start 8 par closing times sirf 4 minutes dete hain.

**Kyun ye example?** Isse dikhta hai ki har start time ka apna best closing time hota hai.

### Brute force

Bina jagah dohraaye saare routes try karo. Routes ki ginti exponential badhti hai.

### Optimal

Best stretch kisi corridor ke opening time se shuru ho sakta hai, to har aisa time `s` try karo. Sirf `l ≤ s` wale corridors usable hain. Unme hume wo route chahiye jiska sabse chhota `r` jitna ho sake bada ho. Saare corridors ko ek baar `r` se sort karo, bada pehle. Usable wale ek-ek karke DSU me jodo. Jaise hi jagah 1 aur n judte hain, aakhri joda `r` wahi value hai, aur stretch `r − s + 1` minutes. Jab `r` best ko hara hi nahi sakta to ruk jao.

## Code likho

Input padho, `longestStay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-time-one-route-stays-o-run]]

Time complexity O(m^2) hai aur extra space O(n + m) hai.

Aam galti: wo minutes ginna jinme koi na koi route khula hai. Beech me route badalna allowed nahi.

**Window ka ek sira fix karo, to doosra sira seedha connectivity ka sawaal ban jaata hai.**
