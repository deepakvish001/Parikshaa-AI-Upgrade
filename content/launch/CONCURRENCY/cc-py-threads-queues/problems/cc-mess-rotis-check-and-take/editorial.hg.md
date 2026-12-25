## Samasya

**Do threads ko ek hi rotiyan lene se kaise rokein?**

```text
Input   Output
7 3     yes
3 5 4   no
        yes
        0
```

7 rotiyon par 3 wali request serve hoti hai aur 4 bachti hain. 5 wali request badi hai. 4 wali sab le jaati hai, isliye 0 bachti hain.

## Samasya samjho

- Ginti store mein rehti hai, aur tum use sirf padh aur likh sakte ho.
- Doosri request tab aa sakti hai jab pehli `take` ke beech mein ho.

> **Note:** har call ke liye lock wahi ek object hona chahiye, isliye wo counter ka hota hai.

## Hal tak pahuncho

### Example 1: do windows, paanch rotiyan

5 rotiyan hain aur 3 wali do requests. Bina lock ke pehli 5 padhti hai aur check paas karti hai. Uske likhne se pehle doosri bhi 5 padhkar paas ho jaati hai. Dono 2 likhti hain, dono yes bolti hain, aur paanch wale bartan se chhe rotiyan nikal gayin. Lock ke saath doosri rukti hai, phir 2 padhkar no bolti hai.

**Kyun ye example?** akele mein har request sahi lagti hai, aur sirf padhne aur likhne ke beech ka gap use todta hai.

### Brute force

Ek hi thread mein requests ek ek karke serve karo. Ye sahi aur sasta hai, par mess mein kai windows hain, isliye calls sach mein kai threads se aati hain.

### Optimal

`__init__` mein ek `threading.Lock` banao. `take` mein store padhne se pehle `with self.lock:` mein jaao, aur likhne ke baad hi niklo. `False` jaldi return karne par bhi `with` block lock chhod deta hai. Ab padhna, check karna aur likhna ek step ban gaya jise doosri call tod nahi sakti.

## Code likho

Ek `RotiCounter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: sirf likhne par lock lagana, jisse check purane number par hota hai; ya method ke andar `with threading.Lock():` likhna, jo har baar naya lock banata hai jise koi aur nahi pakadta.

**Jo check kiya wo kaam karte waqt bhi sach rehna chahiye, isliye check aur kaam ek lock mein karo.**
