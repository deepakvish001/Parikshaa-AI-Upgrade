## Samasya

**Aisa editor banao jiske commands bahar se install hote hain, aur jo unknown naam wali list ko poora mana karta hai.**

```text
Input                        Output
7                            added
plug append                  added
plug reverse                 done
run 2 append abc reverse x   cba
text                         unknown
run 1 cut b                  cut
unknown                      append reverse
names
```

`append` `abc` banata hai aur `reverse` `cba`. Agla run `cut` maangta hai, jo kisi ne install nahi kiya, isliye kuch nahi hota, bas naam likh liya jaata hai.

## Samasya samjho

- Command apna naam khud laata hai. Editor ke code mein naamon ki koi list nahi.
- "Ek bhi nahi chalta" ka matlab "text nahi badla" se zyada hai: command yaad rakh sakta hai ki wo chala tha.
- Naam ya to installed hai ya shayad gayab, dono kabhi nahi, isliye `install` likha hua naam hataata hai.

> **Note:** Naam se object tak ke map ko aksar registry kehte hain. Wo lambi `if` ki kataar ki jagah leta hai.

## Hal tak pahuncho

### Example 1: ek gayab plug-in

Sirf `stamp` installed hai. List stamp, trim, stamp, spell mana hoti hai, aur trim aur spell likhe jaate hain. Ab `trim` aata hai, aur sirf spell likha rehta hai. Ek aur `stamp` 1 likhta hai, kyunki wo pehle kabhi nahi chala.

**Kyun ye example?** Stamp jo number likhta hai usse dikhta hai ki mana hui list sach mein shuru hi nahi hui thi.

### Brute force

`run` mein har command ka ek `if` likho. Program tumhari class badle bina naya command nahi jod sakta, aur naam kai jagah likhe hote hain.

### Optimal

Commands ko map mein rakho. `run` pehle steps par chalta hai aur wo naam jama karta hai jo map mein nahi. Koi mila to unhe likhta hai aur ruk jaata hai. Uske baad hi wo steps par dobara chalta hai aur text ko ek object se doosre tak deta hai. Lists copy hokar bahar jaati hain.

```text
         «interface»
        EditorCommand  <-------------- Editor
        name, run         0..* by name   install, remove, run(steps)
      ^     ^     ^                      text, names, unknown
      |     |     |                             |
   Append  Cut  Reverse, Stamp, Tag             | reads
                (the program's)                 v
                                         Step(name, word)
```

## Code likho

Ek `Editor` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) steps for a run hai aur extra space O(n) hai.

Aam galti: Naam gayab milne tak chalana aur phir purana text wapas rakhna. Apna text wapas la sakte ho, par wo nahi jo kisi aur ke likhe objects ke andar ho chuka.

**Pehle jo check ho sakta hai sab check karo, phir kaam karo.**
