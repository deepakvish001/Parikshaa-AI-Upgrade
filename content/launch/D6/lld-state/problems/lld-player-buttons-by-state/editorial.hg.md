## Samasya

**Teen button wahi karein jo abhi ka state kehta hai.**

```text
Input          Output
11             stopped 2
player bus 3   playing 2
skip bus       playing 3
press bus      paused 3
skip bus       held 3
press bus      held 3
hold bus       paused 3
skip bus       playing 3
hold bus       stopped 1
press bus      playing 1
skip bus
press bus
```

Ek hi button bajata hai, pause karta hai aur phir bajata hai. Hold mein skip bekaar ho jaata hai, aur doosra hold pause wapas laata hai.

## Samasya samjho

- `Player` wo data rakhta hai jo sab states ka saanjha hai: tracks, abhi ka track aur state.
- State ko har call ke saath player milta hai, isliye use apna player nahi rakhna padta.
- `HeldState` ke andar ek doosra state object hai aur wo wahi object lautata hai.

> **Note:** Ek state doosre ko rakh sakta hai; isi tarah machine beech mein rukkar aage chal sakti hai.

## Hal tak pahuncho

### Example 1: city bus ka player

Player track 3 par paused hai aur hold hota hai. `HeldState` paused object rakhta hai. Skip `HeldState` tak pahunchta hai, jo kuch nahi karta. Doosra hold rakhe hue object ke saath `setState` call karta hai, aur agla press track 3 bajata hai.

**Kyun ye example?** Kisi ko likhna nahi pada ki wo paused tha. Object khud hi yaad tha.

### Brute force

Teeno button ke methods mein har state ke naam ka `if` rakho, aur saath mein hold ka flag. Tab ek state ke niyam teen jagah bikhar jaate hain, aur program ka vigyapan kisi mein nahi baithta.

### Optimal

Har state ki ek class likho jisme teeno button hon. `Player` button aur khud ko aage bhejta hai. Naya vyavhaar matlab nayi class: vigyapan chalta hai, aur hold bhi hota hai, tumhare code mein badlaav ke bina.

```text
  Player ------------------> PlayerState <----------+
  press, skip, hold      1   name, press            |
  track, setTrack            skip, hold             |
  state, setState              ^                    |
                               |                    |
    +----------+----------+----+------+---------+   |
    |          |          |           |         |   |
 Stopped    Playing    Paused       Held      AdState
                                  (before) ---------+
                                      (AdState: the program's)
```

## Code likho

Ek `Player` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a button hai aur extra space O(1) for each state on hold hai.

Aam galti: Hold mein sirf naam yaad rakhna. Naam se bana naya object apni ginti kho deta hai, aur bahar ka naam to ban hi nahi sakta.

**State object khud rakho, to laut aana ek assignment hai.**
