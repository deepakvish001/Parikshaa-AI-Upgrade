## Samasya

**Copies ko genre aur phir title se kaise rakhein ki dono ke sawaal jaldi ho jaayein?**

```text
Input              Output
7                  2 anari
1 comedy dhoom 1   yes
1 comedy anari 2   no
3 comedy           1
2 comedy anari     0 -
2 horror raat
4
3 horror
```

Comedy mein `anari` aur `dhoom` hain, isliye pehla jawab `2 anari` hai. Ek `anari` dene ke baad bhi ek copy bachti hai. Horror kabhi add nahi hua, isliye lend fail hota hai, genre sirf ek hai, aur dekhne par `0 -` aata hai.

## Samasya samjho

- Film ka naam genre aur title ke jode se hota hai.
- Bina copy wala title na hone ke barabar hai, aur bina title wala genre bhi.
- Sirf `add` hi nayi entry bana sakta hai.

> **Note:** andar wale map ka size tabhi sahi jawab hai jab usmein mare hue titles na hon.

## Hal tak pahuncho

### Example 1: aakhri copy jaati hai

`thriller` mein ek `raaz` add karo. Bahar wale map mein ek key hai, jiski value ek key wala map hai. `raaz` lend karo: ginti zero ho gayi, to andar wale map se `raaz` erase karo. Wo map ab khali hai, to `thriller` bhi erase karo. `genres()` `0` hai, aur `thriller` ka `look` kuch nahi paata.

**Kyun ye example?** dono mein se koi bhi erase bhoole to ek bhoot reh jaata hai jo abhi bhi gina jaata hai.

### Brute force

Saari films ki ek list rakho aur genre ke har sawaal par us par chalo. Ye sahi hai, par `60000` requests mein lagbhag hazaar million steps ho sakte hain.

### Optimal

`map<string, map<string, int>>` use karo. Bahar ki key genre, andar ki key title. `add` mein `shelf[genre][title]` theek hai, kyunki wahan banana hi hai. `lend` aur `look` mein `find` use karo, jo kabhi insert nahi karta. Aakhri copy jaane par title erase karo, aur map khali ho to genre bhi. Andar wala map sorted hai, isliye uska `begin()` pehla title hai, aur `size()` titles ki ginti.

## Code likho

Ek `FilmShelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: copy check karne ke liye `if (shelf[genre][title] == 0)` likhna. Ye check khud genre bana deta hai.

**Banane ke liye `[]`, dekhne ke liye `find`.**
