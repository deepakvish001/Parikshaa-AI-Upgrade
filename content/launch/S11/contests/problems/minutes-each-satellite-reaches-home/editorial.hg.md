## Samasya

**Intervals me zinda links ke saath har satellite ke wo minute gino jab wo kisi gateway tak pahunch sake.**

```text
Input      Output
4 3 1 10   10 5 3 0
1
2 3 1 6
1 2 4 8
3 4 9 10
```

Link 1-2 satellite 2 ko paanch minute deta hai. Satellite 3 uske peeche hai aur use dono links chahiye, to teen bachte hain.

## Samasya samjho

- Link ke shuru ya khatam hone wale do lagataar moments ke beech kuch nahi badalta.
- Minute us poore group ke liye gina jaata hai jisme gateway ho.
- Time 10^9 tak hai, to poore stretch ek saath gine jaate hain.

> **Note:** Gateway bina kisi link ke bhi poore T minute online hai.

## Hal tak pahuncho

### Example 1: aisa group jise gateway der se milta hai

Ek link satellites 1 aur 2 ko minute 1 se 10 tak jodta hai, aur 2 se gateway 3 ka link sirf minute 8 me hai. Satellites 1 aur 2 poore time ek group hain, par online sirf ek minute.

**Kyun ye example?** Isse dikhta hai ki group me hona aur online hona alag baatein hain, aur ginti sirf doosri ki hai.

### Brute force

Har stretch ke liye union-find banao aur har online satellite me uski lambai jodo. 25000 links par 50000 tak stretches hain, billion se zyada steps.

### Optimal

Time ko saare starts aur ends par kaato, aur har link ko segment tree ke un nodes par daalo jo uske stretches cover karte hain. Tree ko aise union-find ke saath ghoomo jo size se jodta hai aur path compression nahi karta, taaki har join undo ho sake. Beete minutes ka ek clock rakho, aur har node par `credit`: satellite ka jawab root tak ke raaste ke credits ka jod hai, aur root par gateway ho to clock bhi. Child root jab parent root se jude to dono credits aise badlo ki sabka ye jod wahi rahe; undo par ulta karo. Aakhir me saare joins undo ho chuke hote hain aur har satellite apna credit padhta hai.

## Code likho

Input padho, `minutesOnline` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:minutes-each-satellite-reaches-run]]

Time complexity O((n + m log m) log n) hai aur extra space O(n + m log m) hai.

Aam galti: naye jude group ko wo minute de dena jo uske naye parent ne join se pehle jama kiye the. Jodte waqt ghatao aur undo par wapas jodo.

**Undo wala union-find aur roots par lazy value members ko ghoome bina time gin lete hain.**
