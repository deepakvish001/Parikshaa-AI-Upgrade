## Samasya

**Har offices ke jode ke liye batao ki `v`, `u` ke area me hai ya nahi.**

```text
Input     Output
5 3       YES
1 1 2 2   NO
2 5       NO
5 2
4 3
```

Office 5, office 2 ko report karta hai, to pehla jawab `YES` hai. Office 2, office 5 ke upar hai, aur office 3, office 4 se alag branch me hai, to dono `NO` hain.

## Samasya samjho

- Doosri input line office 2 se `n` tak har ek ka ek parent deti hai.
- `u` ke area me `u` khud bhi aata hai.
- Numbers random hain, isliye unke kram par bharosa mat karo.

> **Note:** 200000 tak sawaal hain, isliye ek sawaal ka kaam tree ke size par nirbhar nahi hona chahiye.

## Hal tak pahuncho

### Example 1: do branches wala ek chhota circle

Maano offices 2 aur 3, office 1 ko report karte hain, aur office 4, office 2 ko. Office 1 me ghuso aur use 1 do. Maano walk pehle 2 par jaata hai: use 2 milta hai, aur 4 ko 3. Phir 3 ko 4 milta hai. Office 2 ki range 2 se 3 hai. Office 4 ka entry 3 hai, jo andar hai. Office 3 ka entry 4 hai, jo bahar hai.

**Kyun ye example?** Isme ek branch hai jisme walk baad me jaata hai, isse dikhta hai ki range ke dono sire kyun chahiye.

### Brute force

`v` se shuru karke parents par chalo jab tak `u` mil jaaye ya parents khatam ho jaayein. 100000 offices ki chain me ek sawaal 100000 steps le sakta hai, aur saare sawaal milkar billions.

### Optimal

Depth first walk office me ghusta hai, uske neeche sab kuch dekhta hai, tab bahar aata hai. To beech me diye gaye entry numbers theek uska area hain. Har office ke liye `enter` aur `leave` rakho. Office `v`, `u` ke andar hai jab `enter[u] <= enter[v]` aur `enter[v] <= leave[u]`. Apna stack use karo, kyunki chain me recursion bahut gehra ho jaata hai. Office se nikalne ke liye uske bachchon se pehle uska negative number push karo.

## Code likho

Input padho, `officeInside` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-office-is-it-unde-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: sirf `enter[u] <= enter[v]` check karna. Baad me dekhi gayi branch ke numbers bhi bade hote hain.

**Subtree entry numbers ka ek lagataar block hota hai.**
