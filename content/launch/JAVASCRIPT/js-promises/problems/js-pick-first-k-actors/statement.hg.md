Director ke kai auditions chal rahe hain aur use `k` actors chahiye. Jo `k` log sabse pehle haan bolein wahi liye jaate hain. Agar itne log mana kar dein ki `k` haan kabhi ho hi na sakein, to talash turant khatam.

**Function `firstK(items, k)` likho.** `items` ki har entry number ya promise hai; number pehle se fulfilled gina jaata hai. Ek promise return karo jo:

- pehli `k` fulfilled values ke array ke saath fulfil ho, **jis order mein wo fulfil huin**;
- `new AggregateError(errors)` ke saath reject ho **jaise hi** `items.length - k` se zyada entries reject ho chuki hon. `errors` mein ab tak ke rejection reasons hain, **`items` ke order mein**;
- `k` `0` ho to turant `[]` se fulfil ho; `k` `items.length` se bada ho to turant `[]` wale `AggregateError` se reject ho.

Call ke waqt pehle se settled entries `items` ke order mein ek ek karke gini jaati hain. Tumhara promise settle hone ke baad baad ke results kuch nahi badalte, **tumhara diya hua array bhi nahi**.

`Promise.all`, `allSettled`, `race` ya `any` use mat karo: program unhe hata deta hai.
