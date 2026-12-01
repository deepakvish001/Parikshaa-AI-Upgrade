## Samasya

**Ek hall me ek line me seats 1 se `n` tak hain, shuru me sab khaali. `q` log ek ek karke aate hain, aur har ek ko seat `s` chahiye. Har insaan ko sabse chhoti khaali seat do jo `≥ s` ho, use taken mark karo, aur print karo, ya `NONE` print karo agar `s` se `n` tak har seat taken hai.**

```
Input:
5 6
2 2 5 4 3 1

Output:
2
3
5
4
NONE
1
```

2nd insaan ko bhi seat 2 chahiye, par wo ja chuki hai, to wo right me seat 3 par jata hai. 5th insaan ko seat 3 chahiye, aur seats 3, 4 aur 5 sab taken hain.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Insaan sirf **right** jata hai, bade seat numbers ki taraf. `s` ke left ki khaali seat uske kaam ki nahi. Isi liye 5th insaan ko `NONE` milta hai jabki seat 1 abhi bhi khaali hai.

Statement ko tod kar dekho:

- **Khaali seats** shuru me 1, 2, …, n hain. Seats li jaati hain aur kabhi wapas nahi di jaatin.
- **Har request** wo sabse chhoti khaali seat maangti hai jo kam se kam `s` ho: khaali seats ke beech `s` ki ceiling.
- **Seat lena** use hata deta hai, taaki agli request use dobara na paa sake.

Hal ka dhaancha:

```
free seats in a sorted set -> ceiling(s) -> print it and erase it
```

### Input ke sawaal

- Kitni seats aur requests? **Dono 1 se 10^5.**
- `s` kya hai? **1 se n tak ka ek seat number.**
- Kya seats se zyada requests ho sakti hain? **Haan.** Hall bhar jaane ke baad har request `NONE` print karti hai.

### Output ke sawaal

- Har request ke liye ek line, order me: ek seat number, ya shabd `NONE`.

## Hal tak pahuncho

Chalo kuch logon ko haath se bithaate hain.

**Example 1:** upar wala sample → `2 3 5 4 NONE 1`.

**Kyun ye example?** Isme ek request hai jise right jana padta hai (2nd), ek request jise badi seat jaane ke baad apni hi seat milti hai (4th), ek `NONE` jab hall me left par abhi khaali seat hai (5th), aur sabse left ki ek der wali request (6th).

**Example 2:** 1 seat, seat 1 ke liye 2 requests → `1`, `NONE`.

**Kyun ye example?** Sabse chhota hall. 2nd request saabit karti hai ki seat sach me li gayi.

**Example 3:** 3 seats, requests `3 2 1` → `3`, `2`, `1`.

**Kyun ye example?** Kisi ko hilna nahi padta. Right chalne wala program yahan tez hai, jo uski dheemi chaal chhupa deta hai.

Observations:

- Khaali seats par hume 2 operations chahiye: "sabse chhoti `≥ s` dhoondho" aur "use hatao". Sorted set dono O(log n) me karta hai.
- Taken flags ka simple array O(1) me hata sakta hai, par agli khaali seat dhoondhne ka matlab hai chalna.

### Brute force

Har seat ka ek `taken` flag rakho. Har request ke liye `s` se shuru karo aur jab tak seat taken hai right chalo.

```
for each request s:
    seat = s
    while seat <= n and taken[seat]: seat += 1
    if seat > n: print NONE
    else: taken[seat] = true; print seat
```

Ye sahi hai, par worst case socho: har request ko seat 1 chahiye. k-th insaan k − 1 taken seats par chalta hai, to total 0 + 1 + … + (n − 1) hai, n = 10^5 ke liye lagbhag n² / 2 = 5 · 10^9 steps. C++ me jab humne chalaya to ye lagbhag 3.5 seconds laga, jabki limit 1 second hai.

### Optimal

Khaali seats ko ordered set me rakho. Har request par `s` ki ceiling poochho, phir use erase karo.

```
free = ordered set {1, 2, ..., n}
for each request s:
    it = the smallest element >= s in free
    if there is none: print NONE
    else: print it; erase it from free
```

Har request O(log n) ki hai, to saari milakar O(q log n). Set banana O(n) hai.

- **C++:** `set<int> freeSeats;`. `freeSeats.lower_bound(s)` pehli khaali seat `≥ s` hai, jo theek ceiling hai. Agar wo `end()` ke barabar hai, to koi nahi. `freeSeats.erase(it)` us seat ko amortised O(1) me hatata hai, kyunki iterator pehle se haath me hai. 1 se n tak hint `freeSeats.end()` ke saath insert karo: sorted input tab tree ko O(n) me banata hai.
- **Java:** `TreeSet<Integer> freeSeats`. `freeSeats.ceiling(s)` seat ya `null` lautata hai. Use `Integer` me rakho, `null` check karo, phir `freeSeats.remove(seat)` call karo.

Ab lalchaane wala galat mod. Student `ceiling(s)` se seat dhoondhta hai, print karta hai, aur doosra kadam bhool jata hai. **Lekin ye galat jawab deta hai!** `remove` ke bina seat 2 set me reh jaati hai, to example 1 me 2nd insaan ko bhi seat 2 milti hai. Uske baad har jawab aisi seat ho sakta hai jo pehle se taken hai.

> **Note:** Set par "dhoondhna" aur "lena" 2 alag calls hain. `lower_bound` aur `ceiling` sirf dekhte hain; wo set ko kabhi nahi badalte. Sirf `erase` aur `remove` seat ko hataate hain.

Chalo example 1 par optimal steps check karte hain. Khaali set shuru me {1, 2, 3, 4, 5} hai.

- `s = 2`: ceiling 2 hai. 2 print karo; set {1, 3, 4, 5} hai.
- `s = 2`: ceiling 3 hai. 3 print karo; set {1, 4, 5} hai.
- `s = 5`: 5 print karo; set {1, 4} hai.
- `s = 4`: 4 print karo; set {1} hai.
- `s = 3`: {1} me kuch bhi `≥ 3` nahi. `NONE` print karo.
- `s = 1`: 1 print karo; set khaali hai.

> **Note:** Jo iterator haath me hai usi se erase karo, `freeSeats.erase(it)`, na ki `freeSeats.erase(seat)`. Dono sahi hain, par value se erase karna tree ko doosri baar search karta hai.

## Code likho

Pehle sanity checks:

- Kya har seat zyada se zyada 1 baar di jaati hai?
- Kya request sirf right jaati hai?
- Kya bhara hall, ya bhari right side, bina crash ke `NONE` print karta hai?

[[code-tabs]]

C++ `lower_bound` aur `erase(it)` ke saath `set<int>` use karta hai. Java `ceiling`, `null` check aur `remove` ke saath `TreeSet<Integer>` use karta hai. Python, JavaScript aur C me sorted set nahi hai. Wo is problem ki ek baat use karte hain: seats li jaati hain aur kabhi wapas nahi di jaatin. To `jump[x]` tab tak `x` rehta hai jab tak seat `x` khaali hai, aur taken seat aur right ki taraf point karti hai. `s` se jumps follow karne par sabse chhoti khaali seat `≥ s` milti hai, aur seat n + 1 ka matlab `NONE`. Har search apna chala hua raasta chhota kar deti hai (path compression), to chains chhoti rehti hain.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain. Dekho seats lene par jumps kaise badhte hain.

[[visual:next-seat-dry-run]]

**Time complexity:** set ke saath O(n + q log n): banane ke liye O(n), phir har request par 1 ceiling aur 1 erase. Brute force walk worst case me O(n · q) tha.

**Space complexity:** khaali seats ke liye O(n).

Dilchasp observations:

- **Jo dhoondhna hai wahi store karo.** Hum khaali seats rakhte hain, taken nahi, kyunki sawaal agli khaali seat ka hai.
- **lower_bound hi ceiling hai.** C++ me sabse chhote element `≥ s` ke liye peeche kadam nahi chahiye, floor ke ulat.
- **Jaldi chalne wala sample dheema program chhupa sakta hai.** Example 3 walk ke saath tez chalta hai; sirf wo test jisme sabko seat 1 chahiye n² / 2 ki keemat dikhata hai.

Aam galtiyan:

- Seat dhoondhna par erase na karna, to 2 log use share karte hain.
- `s` se seat by seat chalna, jo bahut dheema hai jab bahut log ek hi hissa chahte hain.
- Java `ceiling` ka result `null` check se pehle `int` ki tarah use karna.

Is chapter ke related problems: `floor-price-lookup` (ceiling ki jagah floor, ek aise set par jo kabhi nahi badalta) aur `booking-conflict-check` (sorted set ke padosi tay karte hain ki nayi booking fit hoti hai ya nahi).

Interview follow-ups:

- **Agar log chale bhi jaayein, to seat phir khaali ho jaaye?** Use set me wapas insert karo. Jump array ab kaam nahi karta, kyunki wo phir left point nahi kar sakta, par set ise O(log n) me sambhalta hai.
- **Agar insaan dono taraf ki sabse paas wali khaali seat le?** `lower_bound(s)` aur usse theek pehle wala element dekho, aur jo paas ho wo chuno.

**Revision card:** sabse chhoti khaali seat `≥ s`, phir use lo: C++ `it = freeSeats.lower_bound(s)` aur `erase(it)`, Java `ceiling(s)` `null` check aur `remove` ke saath. O(n + q log n). `s` se walk O(n · q) hai (TLE); erase bhoolna ek seat 2 baar deta hai (WA).

**lower_bound ya ceiling se dhoondho, phir erase karo: di gayi seat ko set chhodna hi hoga.**
