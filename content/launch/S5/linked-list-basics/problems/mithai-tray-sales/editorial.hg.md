## Samasya

**Dibbon ki row ek linked list hai. Har bikri current row ki position `p` ka dibba hatati hai. Position se delete karne ke liye dummy node use karo, aur bache dibbe print karo, ya `EMPTY`.**

```text
Input              Output
1                  70 20
5 3
40 10 70 20 50
2 1 3
```

Position 2 10 ko hatati hai. Phir position 1 40 ko hatati hai, jo naya pehla dibba hai. Phir position 3 50 ko hatati hai, jo ab aakhri dibba hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan poochho "positions abhi bache dibbe ginti hain, ya shuru wale dibbe?" Jawab, **abhi wale**, pehli ke baad har bikri ko badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Row ek **singly linked list** hai; head sabse baayein wala dibba hai.
- Bikri ek **position** bataati hai, code nahi. Positions **1** se ginti hain.
- Positions **us pal bache** dibbon ko ginti hain.
- Position 1 **head** ko hatati hai. Ye zaroori hai: head badal sakta hai.
- Agar kuch nahi bacha to hum **`EMPTY`** print karte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int deleteAt(vector<int>& nxt, int head, int p) {
    // find the node just before position p
    // unlink the node after it
    // return the head after the removal
}
```

Har line abhi nahi pata. Par ye pata hai ki ye `nxt` me links badalta hai aur head lautata hai, jo naya bhi ho sakta hai.

### Input ke baare me sawaal

- Kya `p` 1 ho sakta hai? **Haan.**
- Kya `p` aakhri position ho sakti hai? **Haan.**
- Kya `p` end ke paar ho sakta hai? **Nahi**, statement iska vaada karta hai.
- Kya har dibba bik sakta hai? **Haan**, jab `q = n`.

### Output ke baare me sawaal

- Hum codes print karte hain ya positions? **Codes.**
- Agar tray khaali ho to? **`EMPTY`.**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 4, sell 2      ->  3
```

**Kyun ye example?** Aakhri dibba bechna. Usse pehle wale node ko `next = null` milna chahiye.

```text
3 4, sell 1      ->  4
```

**Kyun ye example?** Pehla dibba bechna. Usse pehle koi dibba nahi, isliye head khud khisakta hai.

```text
7, sell 1        ->  EMPTY
```

**Kyun ye example?** Akela dibba chala jaata hai. Head null ho jaata hai aur hume shabd print karna hai.

Haath se chalane ke liye hum pehla sample lenge: ye beech se, aage se aur end se bechta hai.

Kuch observations:

- Node unlink karne ke liye hum usse **pehle** wale node ka `next` badalte hain. Node khud ko unlink nahi kar sakta.
- Position `p` se pehle wala node position `p - 1` par hai, jo head se `p - 2` steps hai.
- Position 1 se pehle koi node nahi. Dummy yahi ek case theek karta hai.

### Brute force

Sabse saral idea codes ko array me rakhta hai aur index `p - 1` delete karta hai:

```python
del a[p - 1]
```

Ye sahi hai. Har delete daayein ke dibbe khiskata hai, O(n), aur `n ≤ 2000` ke saath ye tez hai. Hum ise **checker** ki tarah use karte hain. Par ye array wala tareeka hai, aur ye chapter list wale tareeke ke baare me hai.

### Optimal

Head ke aage ek **dummy** node rakho: `nxt[dummy] = head`. Ab har asli node se pehle ek node hai, aur position `p` se pehle wala node dummy se theek `p - 1` steps par hai.

```python
def delete_at(nxt, head, p):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    for _ in range(p - 1):
        prev = nxt[prev]
    gone = nxt[prev]
    nxt[prev] = nxt[gone]
    return nxt[dummy]
```

`p = 1` ke liye loop nahi chalta, `prev` dummy hai, aur `nxt[dummy]` doosra node ban jaata hai: naya head. Koi special case nahi.

Chalo pehla sample haath se chalate hain. Nodes 1 se 5 me `40 10 70 20 50` hain:

```text
start:   D -> 1 -> 2 -> 3 -> 4 -> 5          40 10 70 20 50
p = 2:   1 step, prev = 1, gone = 2          40 70 20 50
p = 1:   0 steps, prev = D, gone = 1         70 20 50     (head is now 3)
p = 3:   2 steps, prev = 4, gone = 5         70 20        (nxt[4] = 0)
```

> **Note:** Steps dummy se gino, head se nahi. Dummy se `p - 1` steps position `p - 1` tak pahunchte hain. Loop ko `for _ in range(p)` likhna position `p` **par** utarta hai, ek node zyada aage.

Ek galat mod jo dekhna chahiye: dummy nahi, `prev = head`, aur `p - 2` steps. Ye har `p ≥ 2` ke liye chalta hai. `p = 1` ke liye loop zero baar chalta hai aur code phir bhi head ke baad wala node hatata hai. Pehla dibba kabhi bik hi nahi sakta. **Seekh: jab head delete ho sakta hai, to aage dummy rakho, ya position 1 ko pehle sambhalo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `prev` **dummy** se shuru hota hai? Haan.
- Kya walk **`p - 1`** steps leti hai? Haan.
- Kya har bikri ke baad head `nxt[dummy]` se wapas padha jaata hai? Haan.
- Kya head 0 hone par **`EMPTY`** print hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: `prev` dummy se har position se pehle wale node tak chalta hai, phir ek link bike dibbe ko chhod deta hai.

[[visual:mithai-tray-dry-run]]

### Time complexity kya hai?

Position `p` ki bikri `p - 1` steps chalti hai, O(n). Saari bikri: O(n · q). Hamari limits ke liye Time complexity zyada se zyada lagbhag `2000 · 2000 / 2 = 2 · 10^6` steps hai.

### Space complexity kya hai?

Nodes O(n) lete hain. Dummy ek extra slot hai: O(1) extra.

### Dilchasp observations

- Dummy kabhi print nahi hota aur kabhi bikta nahi. Wo bas position 1 ko ek "pehle wala node" deta hai.
- Unlink khud O(1) hai. Kharcha walk ka hai. Array ka kharcha ulta hai: index `p - 1` dhoondhna O(1), khiskana O(n).
- Unlink ke baad bika node pool me abhi bhi hai; bas head se ab us tak nahi pahuncha ja sakta. C++ me asli nodes ke saath tum isi jagah use `delete` karte, warna memory leak hoti.
- Ek hi position do baar bechna do alag dibbe hatata hai, kyunki har bikri ke baad row jud jaati hai.

### Aam galtiyan

- `p - 1` ki jagah `p` steps chalna: galat dibba jaata hai.
- Na dummy, na special case: position 1 kabhi nahi hatti.
- `EMPTY` ki jagah khaali line print karna.

### Hamare tests kaunse edge cases jaanchte hain

Hamesha position 1, hamesha aakhri position, har dibba bika, ek dibba bacha, ek hi position do baar, aur barabar codes.

### Interview follow-ups

- "End se k-va node delete karo." Pehle length nikalo, phir wo position `length - k + 1` hai.
- "Bina dummy ke aage ke deletes O(1) karo." Pehle `p == 1` check karo aur `nxt[head]` lautao.

**Seekh: dummy node head ko ek pehle wala node deta hai, isliye position 1 par delete karna bhi wahi do lines hain jo kahin aur delete karna.**
