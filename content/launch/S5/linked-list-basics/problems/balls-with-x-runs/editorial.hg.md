## Samasya

**Ek innings ki balls arrays ke roop me di gayi ek linked list hain. Head se uspar chalo, theek `x` runs wali balls gino, aur list me unki positions print karo.**

```text
Input                  Output
1                      3 2 4 6
6 4 4
4 4 4 1 6 0
5 6 0 2 3 1
```

Chain `4 → 2 → 6 → 1 → 5 → 3` hai. Balls ne kram se `1 4 0 4 6 4` runs banaye, isliye balls 2, 4 aur 6 par 4 runs bane.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan poochho "aapko card numbers chahiye ya ball numbers?" Dono alag hain, aur sirf ek sahi hai.

Chalo statement ko uske **key hisson** me todte hain:

- Cards ek **singly linked list** hain: `h` head hai, `next[i]` card `i` ke baad wala card.
- **Ball number** list me position hai, head par **1** se. Ye zaroori hai: ye card number nahi hai.
- Hume theek `x` runs wali **har** ball chahiye, sirf pehli nahi.
- Hum **ginti** print karte hain, phir positions kram se; koi na ho to sirf `0`.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> findAll(const vector<int>& run, const vector<int>& nxt, int head, int x) {
    // walk from head; count positions from 1
    // record the position of every node whose run equals x
}
```

Har line abhi nahi pata. Par ye pata hai ki ye list ko sirf padhta hai. Kuch insert ya delete nahi hota.

### Input ke baare me sawaal

- Kya cards ball ke kram me hain? **Nahi.** Kram sirf links dete hain.
- Kya `x` 0 ho sakta hai? **Haan.** Dot ball ek asli value hai, "kuch nahi" nahi.
- Kya har ball match kar sakti hai? **Haan.** Kya koi bhi nahi? **Haan.**
- Kitne cards? **Kul 5 · 10^4 tak.**

### Output ke baare me sawaal

- Positions 0 se ya 1 se? **1 se.**
- Kis kram me? **Badhte**, jo walk ka kram hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
cards 1..5 in order, runs 1 0 1 0 1, x = 1    ->  3 1 3 5
```

**Kyun ye example?** Yahan card `i` ball `i` hai, isliye card numbers aur ball numbers mel khaate hain. Galat program bhi ye case paas kar sakta hai, isliye ye hamara akela test nahi ho sakta.

```text
chain 2 -> 1, run[2] = 3, run[1] = 0, x = 0    ->  1 2
```

**Kyun ye example?** Match card 1 hai par ball 2. Ye labels aur positions ko sabse chhote tareeke se alag karta hai.

```text
chain 6 -> 5 -> 4 -> 3 -> 2 -> 1, x = 4, balls 1 and 6 match    ->  2 1 6
```

**Kyun ye example?** Matches door-door hain. Jo program pehle match par rukta hai wo `1 1` print karta hai.

Haath se chalane ke liye hum pehla sample lenge: teen matches wali ek mili-juli chain.

Kuch observations:

- List ko positions nahi pata. Chalte hue hum unhe khud **ginte** hain.
- Har node dekhna padega, kyunki unme se koi bhi match kar sakta hai.
- Jawab bina sort kiye hamesha badhte kram me hota hai, kyunki walk balls ko usi kram me milti hai jisme wo daali gayi.

### Brute force

Ek seedha idea pehle list ko ball ke kram me ek array me copy karta hai. Tab position array index plus 1 hai.

```python
order = []
cur = head
while cur != 0:
    order.append(run[cur])
    cur = nxt[cur]
found = [i + 1 for i in range(len(order)) if order[i] == x]
```

Ye sahi hai aur O(n) hai. Ye size `n` ka ek doosra array use karta hai, jiski hume zaroorat nahi.

### Optimal

List par ek baar chalo aur ek counter `pos` rakho jo har node par 1 badhta hai:

```python
def find_all(run, nxt, head, x):
    found = []
    pos = 0
    cur = head
    while cur != 0:
        pos += 1
        if run[cur] == x:
            found.append(pos)
        cur = nxt[cur]
    return found
```

`pos` check se **pehle** badhta hai, isliye head position 1 hai.

Chalo pehla sample haath se chalate hain. `x = 4`:

```text
cur  pos  run[cur]  match?
 4    1      1
 2    2      4      yes -> found = [2]
 6    3      0
 1    4      4      yes -> found = [2, 4]
 5    5      6
 3    6      4      yes -> found = [2, 4, 6]
 0    stop
```

Output: `3 2 4 6`.

> **Note:** Agar hum `pos` ki jagah `cur` print karte, to `3 2 1 3` print hota: cards 2, 1 aur 3. Ye mile-jule box ke labels hain, ball numbers nahi.

Ek galat mod jo dekhna chahiye: `if run[cur] == x: found.append(pos); break`. Ye lesson ka **search** loop hai, jo pehle match par rukta hai. Yahan hume **ginti** chahiye, isliye walk hamesha end tak jaati hai. **Seekh: pehle tay karo ki tumhe ek match chahiye ya saare; isi se tay hota hai ki loop jaldi ruk sakta hai ya nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya walk `next` follow karti hai, index ka kram nahi? Haan.
- Kya `pos` 0 se shuru hokar check se **pehle** badhta hai? Haan.
- Kya hum `pos` record karte hain, `cur` nahi? Haan.
- Kya walk end tak jaati hai, bina `break` ke? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har node ko agla ball number milta hai, aur teeno matches record hote hain.

[[visual:balls-x-runs-dry-run]]

### Time complexity kya hai?

`n` nodes par ek walk: Time complexity har innings ke liye O(n) hai aur kul O(5 · 10^4).

### Space complexity kya hai?

O(1) extra, jawabon ki list ke alawa, jo `n` positions tak rakh sakti hai.

### Dilchasp observations

- Wahi loop kai sawaalon ka jawab deta hai: ginti, positions, jod. Sirf andar ka hissa badalta hai.
- Position walk ki banayi cheez hai. Node ke paas value aur next hai, par index nahi.
- Input arrays pehle se ek array pool hain: card `i` node `i` hai, `run[i]` uski value aur `next[i]` uska link. Hume asli nodes banane ki zaroorat nahi padi, aur walk wahi loop hai jo pointers ke saath hota.
- Jawab ki line lambi ho sakti hai: jab har ball match kare, to usme `n + 1` numbers hote hain. Use ek string ya buffer me banao aur ek baar print karo.

### Aam galtiyan

- Ball numbers ki jagah card numbers print karna.
- Positions 0 se ginna.
- Pehle match par rukna.
- `next` ko nazarandaaz karke cards `1 … n` index ke kram me padhna.

### Hamare tests kaunse edge cases jaanchte hain

`x = 0`, `x = 6`, har ball match, koi ball match nahi, sirf pehli ya sirf aakhri ball match, kram me aur ulte kram me cards, aur `5 · 10^4` cards.

### Interview follow-ups

- "Kai alag `x` values ka jawab jaldi do." Ek baar chalo aur 7 run values me se har ek ki positions rakh lo.
- "Card numbers bhi print karo." Jodi `(pos, cur)` record karo.
- "`x` runs wali aakhri ball kaunsi thi?" Sirf sabse taaza match hua `pos` rakho; walk khatam hote hi jawab taiyaar hai, jawabon ki list ke bina.

**Seekh: linked list me indices nahi hote; position bas ek counter hai jo walk head se saath lekar chalti hai.**
