## Samasya

**Har student ke liye baari-baari batao ki screen par sirf uska order bachne se pehle naam ke kitne letters type hote hain.**

```text
Input   Output
4       4 3 1 1
ravi
raj
meena
ravi
```

Pehle ravi ka ek joda abhi wait kar raha hai, to naam ka koi start unique nahi aur 4 letters type hote hain. raj ke starts r aur ra aakhri ravi me bhi hain, par raj nahi. meena aur aakhri ravi ko ek letter lagta hai.

## Samasya samjho

- Screen par sirf wahi orders hain jo abhi wait kar rahe hain.
- Agar koi start kabhi unique na bane, to poora naam type hota hai.
- Har kisi ka jawab kam se kam 1 hai.

> **Note:** Jo student ja chuka hai wo baad me aane walon ke liye matter nahi karta.

## Hal tak pahuncho

### Example 1: chhota naam lambe naam ke andar

Orders `bo`, `bobby`, `ali` lo. bo ke starts b aur bo bobby me bhi hain, to 2 letters type hote hain. Phir bo chala jaata hai. bobby ke liye koi aur waiting naam b se shuru nahi hota, to 1 letter. ali ko 1 letter.

**Kyun ye example?** Naamon ka wahi joda ek student ko lamba jawab deta hai aur doosre ko chhota.

### Brute force

Har student ke liye lambe hote starts ko har baad wale naam se test karo. 100000 naamon par ye arabon comparisons hain.

### Optimal

Har naam ek trie me daalo aur har node par un waiting naamon ki ginti rakho jo wahan se guzarte hain. Student serve ho to uske naam par chalo aur har node se 1 ghatao. Jo pehla node 0 ho jaaye wo ab kisi aur ka nahi, to typing us depth par rukti hai. Koi node 0 na ho to poora naam type hota hai.

## Code likho

Input padho, `lettersTyped` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-counter-types-until-on-run]]

Time complexity O(total length) hai aur extra space O(26 · total length) hai.

Aam galti: ginti ek baar banana aur kabhi na ghatana, jisse jawab zyada lambe aate hain.

**Counter wali trie me words hatana utna hi aasaan hai jitna jodna.**
