## Samasya

**Kai threads ko thode se camera udhaar do, wait ke saath, aur har ek wapas lo.**

```text
Input              Output
7                  asha:cam1
cam1 cam2          ravi:cam2
lend asha          -
lend ravi          -
lend meena         yes meena:cam2
shoot kabir good   -
back ravi cam2     yes kabir:cam2:good
free
back meena cam2
```

Dono camera bahar hain, isliye Meena aur Kabir sote hain. Lauta hua `cam2` Meena ko milta hai, uske baad Kabir ko, jiska `with` block use turant wapas deta hai.

## Samasya samjho

- Free camera aur diya hua camera pool mein do alag jagah hain, dono mein ek saath kabhi nahi.
- Wapsi sirf ek daava hai. Pool use apni jaankari se milata hai.
- Photo fail ho sakta hai, uske saath camera gaayab nahi hona chahiye.

> **Note:** `free()` wali list copy hai. Program uske saath kya karta hai, isse pool ko matlab nahi.

## Hal tak pahuncho

### Example 1: ek camera aur ek kharab photo

Camera ek hai. Tara use leti hai aur Ravi shoot karna chahta hai, to wo sota hai. Tara lautati hai: jawab `True` hai aur Ravi jaagta hai. Uska photo exception deta hai, `finally` camera wapas deta hai, aur error uske caller tak pahunchti hai. Tara dobara lautaye to use `False` milta hai.

**Kyun ye example?** Wapsi, jaagna, fail hona aur doosri wapsi, sab ek hi camera par dikhte hain.

### Brute force

Haath se lend karo aur har use ke baad wapsi likho. Har caller ko har raaste par yaad rakhna padega, aur pehli exception ek camera hamesha ke liye le jaati hai.

### Optimal

Pool free naamon ki line aur camera se person ka map rakhta hai, dono ek condition ke neeche. `lend` `while` mein sota hai, `give_back` dekhta hai ki kiske paas hai aur ek sone wale ko jagata hai, kyunki ek camera ek hi ke kaam ka hai. `lent` naya state nahi jodta: wo `lend`, `try`, `finally`, `give_back` hai.

```text
  person threads              CameraPool
  lend(person) ----------->  _free    c2, c3   (longest free first)
  give_back(person, c) --->  _holder  c1 -> asha
                                 ^
  with lent(person) as c:        | lend at the start,
      ...block...  --------------+ give_back at the end, always
                                 |
                               cond   (sleep while _free is empty)
```

## Code likho

Ek `CameraPool` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call, O(c) for the list of c free cameras hai aur extra space O(c) hai.

Aam galti: Jo bhi lautaya jaaye use maan lena. Doosri wapsi wahi naam line mein do baar daal deti hai, aur do log ek hi camera lekar chal dete hain.

**Jo udhaar deta hai use pata ho kiske paas hai, aur har raaste par wapas le.**
