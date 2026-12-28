## Samasya

**Split ko aise theek karo ki ek ghar ki saari rows ek hi pile mein aayein.**

```text
Input                   Output
1                       3 5
8 3 40                  0 1 5
12 12 5 30 5 12 30 30   2 3 4 6 7
5 30 12
```

Diya hua program theek 4 rows leta hai: ghar 5 ki dono rows aur ghar 30 ki do. Ghar 30 ki teesri row train mein rehti hai, isliye wo ghar dono taraf hai.

## Samasya samjho

- Hissa kam se kam ki seema hai, theek size nahi: aakhri liya gaya ghar use paar kar sakta hai.
- Theek barabar pahunchna kaafi hai.
- `order` ka aakhri ghar har haal mein train mein rehta hai.

> **Note:** Model ghar ki aam khapat uski doosri rows se yaad rakhta hai. Tab test un gharon ke baare mein poochta hai jinhe wo jaanta hai, aur 4 units ki chhoti chook naye gharon ke baare mein kuch nahi batati.

## Hal tak pahuncho

### Example 1: teen ghar

Ghar A, B, C ki 3, 2 aur 5 rows hain, isi kram mein, aur hissa 10 ka 40 percent hai, yaani 4 rows. A se 3 aati hain, jo 4 se kam hai. B se 5 ho jaati hain, aur hum rukte hain. Phati hui version 4 rows leti: A ki 3 aur B ki 1.

**Kyun ye example?** Hissa ghar B ke andar padta hai, theek wahin jahan rows se kaatna ghar ko phaad deta hai.

### Brute force

Har ghar ke liye apni rows jama karne ko saari rows par dobara chalo. 50,000 rows aur 25,000 gharon par ye ek billion se zyada steps hain.

### Optimal

Har row ko `order` mein uske ghar ki jagah do. Har jagah ki rows gino aur ginti jodte jao. Pehla sum jo hisse tak pahunche, batata hai ki kitne ghar lene hain, zyada se zyada ek chhod kar saare. Row test pile mein hai jab uski jagah us number se kam ho.

## Code likho

Input padho, `split_houses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Sirf rows ki ginti ka rounding theek karna. Rows ginne wala koi bhi cut ghar ke andar pad sakta hai.

**Jo saath ka hai wo saath jaata hai, aur pile ke size ko jhukna padta hai.**
