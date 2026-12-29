## Samasya

**Folders aur files ka tree rakho, aur batao kaun kya kar sakta hai, naam se ya link se.**

```text
Input                       Output
9                           yes
space asha home             yes
folder asha trip home       yes
share asha home ravi read   yes
can ravi trip read          no
can ravi trip write         link1
link asha trip write 10     yes
bylink link1 trip write     no
pass 10
bylink link1 trip write
```

`home` par Ravi ka `read` `trip` tak pahunchta hai, isliye wo padhta hai par likhta nahi. Link minute 10 par khatam hota hai, aur minute 10 par kuch nahi deta.

## Samasya samjho

- Rights ke baare mein sirf do baatein store hoti hain: top folder ka owner kaun hai, aur kis item par kya share hua.
- Sabse paas ka share tay karta hai, isliye neeche ka `none` ek folder ko private bana sakta hai.
- Link ke apne koi rights nahi hain. Wo banane wale ke rights udhaar deta hai, ek had tak.

> **Note:** Nouns se teen classes nikalti hain: `Item` upar ka raasta jaanta hai, `Link` apna ant aur banane wala, aur `Drive` niyam dekhti hai.

## Hal tak pahuncho

### Example 1: shaadi ka folder

Meera `wedding` ki owner hai aur Om ko `write` deti hai. Om uske andar `menu` ka `read` link banata hai. Phir Meera `menu` par Om ko `none` karti hai. Om ab bhi `wedding` mein likhta hai, par `menu` ke liye sabse paas ka share mana karta hai, aur uska link bhi.

**Kyun ye example?** Ek share ne do jawab badle, aur kisi code ne links dhoondhe nahi.

### Brute force

Har item par rights ki poori table rakho, aur owner bhi. Phir share, move aur remove sabko andar ka sab kuch phir likhna padta hai, aur links bhi. Ek jagah bhoole to darwaza khula reh jaata hai.

### Optimal

`Item` ko parents ke raste upar chalne do: aakhri wala owner deta hai, user ke saath share hua pehla wala right deta hai. `Link` apne right aur banane wale ke abhi ke right mein se chhota leta hai. Isliye move sirf ek parent badalta hai, aur kuch purana padne layak bachta hi nahi.

```text
  «interface»
    Clock <--------- Drive ----------------> Link
    now()            |  add, share, move     item, maker
                     |  remove, can, links   level, ends
                     v 0..*                     |
                    Item <----------------------+
                    path, owner, levelOf
                    parent: Item  (none for a top folder)
                    inside: 0..* Item
```

## Code likho

Ek `Drive` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(depth) for a question about a right hai aur extra space O(n + s) hai.

Aam galti: Folder ke shares har naye item mein copy karna. Ye tab tak chalta hai jab tak koi ek din baad folder share na kare.

**Jo logon ne tay kiya wo store karo, aur jo usse nikalta hai use poochhne par nikaalo.**
