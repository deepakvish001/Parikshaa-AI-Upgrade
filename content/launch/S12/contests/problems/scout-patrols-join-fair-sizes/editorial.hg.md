## Samasya

**Kam se kam kitne patrols bach sakte hain aur sabse bada patrol kitna ban sakta hai, batao.**

```text
Input     Output
4         1 11
1 1 2 7
```

Do 1 milkar 2 banate hain, jo 2 se judkar 4 banata hai, jo 7 se judta hai. To 11 ka ek patrol mumkin hai.

## Samasya samjho

- Sirf aas paas wale jud sakte hain.
- Size 4 aur 8 jud sakte hain; 4 aur 9 nahi.
- Joins ka order free hai.

> **Note:** Patrol hamesha original line ka ek lagataar hissa hota hai, aur uska size us hisse ka sum.

## Hal tak pahuncho

### Example 1: ek join jo line ko atka deta hai

2 1 1 lo. 2 aur 1 jodne par 3 aur 1 bachte hain, 2 patrols par atak gaye. Pehle 1 aur 1 jodo to 2 aur 2, phir 4. To jawab 1 hai.

**Kyun ye example?** Greedy order fail ho sakta hai, isliye har order cover karna padta hai.

### Brute force

Har line se har possible join try karo. Har naye patrol ke saath lines ki ginti dugni hoti jaati hai.

### Optimal

Kisi hisse ka aakhri join ek left aur ek right part ko milata hai jo khud ek ek patrol the. To hissa tab banta hai jab kisi split ke dono parts bante hon aur sums balanced hon. Total `T` ho to left ka sum `T / 3` se `2T / 3` tak hota hai. Chhote se bade hisse solve karo. Phir prefixes par doosra pass line ko dhakne wale kam se kam hisse chunta hai.

## Code likho

Input padho, `fewestPatrols` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scout-patrols-join-fair-sizes-run]]

Time complexity O(n^3) simple, or O(n^2 log n) with bitmasks hai aur extra space O(n^2) hai.

Aam galti: jo pair pehle allowed ho use jod dena aur kabhi peeche na lautna.

**Jab merges ka order matter kare, to pucho ki kaun se hisse ek ban kar khatam ho sakte hain.**
