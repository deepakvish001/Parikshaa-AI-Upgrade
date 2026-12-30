## Samasya

**Pichhli calls ka haal dekh kar har message ke liye tay karo ki gateway ko call karna hai ya nahi.**

```text
Input      Output
11         a sent
2 10 1     b sent
ask 0 a    c refused
ask 1 b    d sent
bad 2 a    e refused
bad 3 b    f refused
ask 5 c    g sent
ask 13 d
ask 13 e
bad 15 d
ask 20 f
ask 25 g
```

`a` aur `b` ek ke baad ek fail hote hain, isliye 3 par breaker open hota hai. 13 par wo `d` ko probe ki tarah jaane deta hai; `d` 15 par fail hota hai, aur agle probe ko 25 tak rukna padta hai.

## Samasya samjho

- Mana kiya hua message clinic ke app ka kuch nahi leta: koi thread us gateway ka intezaar nahi karta jo jawab nahi dega.
- Aaram gateway ko uthne ka samay deta hai, aur thode se probes tab tak bheed ko door rakhte hain.
- Jawab state badalne ke baad bhi aa sakta hai. Tab wo purane samay ki baat karta hai.

> **Note:** Open se half open ka badlaav koi timer nahi karta. Wo tab hota hai jab agla message poochta hai.

## Hal tak pahuncho

### Example 1: ek jawab jo der se aata hai

`limit` 1, `rest` 4, `probes` 1 lo. `x` aur `y` 0 par jaate hain. `x` 1 par fail: open, number 2. 5 par `z` probe hai: half open, number 3. 6 par `y` ka jawab aata hai, safal. Uska token 1 hai, isliye chhod diya. Faisla sirf `z` ka jawab karega.

**Kyun ye example?** Token na ho to `y` breaker ko closed kar deta, aur poori bheed us gateway par jaati jisne ek bhi nayi call ka jawab nahi diya.

### Brute force

Saare events rakho aur har sawaal par unhe phir chalao. 2000 events par ek jawab ke liye 2000 tak kadam, aur list din bhar badhti hai.

### Optimal

State, uske shuru hone ka samay aur uski ginti rakho, aur state ke har badlaav ko agla number do. Badlaav ek hi method me rakho jo saari ginti bhi saaf kare: tab koi state doosri ka bacha hua lekar shuru nahi hoti. `allow` wahi number token ki tarah lautata hai, aur `done` sabse pehle use milata hai.

## Code likho

Ek `Breaker` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(1) hai.

Aam galti: Har `done` ko abhi ke gateway ki khabar maan lena. Asli system me service bimaar ho to dheeme jawab aam baat hain, isliye ye galti theek tab dikhti hai jab breaker ki zaroorat hoti hai.

**Breaker dono taraf ko bachata hai, par tabhi jab wo sirf apni abhi ki state ke jawab sune.**
