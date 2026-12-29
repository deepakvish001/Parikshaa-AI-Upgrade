## Samasya

**Texts ko drive par aisi class se save karo jisme sirf wahi do options hain jo callers istemal karte hain, aur jo file rehni chahiye wo kabhi na khoye.**

```text
Input                  Output
5                      home/list
saver s home keep      home/list-2
save s list tea        two eggs
save s list two eggs   2
read home/list-2
writes
```

Pehle save ke baad `home/list` bhar chuka hai. Saver purani files rakhta hai, isliye `home/list-2` dekhta hai, use khaali paata hai aur wahin likhta hai.

## Samasya samjho

- Jo option koi set nahi karta wo option nahi hai. Wo ek pakki value hai jisme bas zyada kaam lagta hai.
- Defaults contract ka hissa hain: `docs`, aur replace karna.
- Drive sabki hai, isliye saver apni yaad par bharosa na kare.

> **Note:** On ya off wale aath options se hi 256 combinations bante hain. Unhe kabhi kisi ne test nahi kiya tha.

## Hal tak pahuncho

### Example 1: ek saver jo `fees` mein purani files rakhta hai

`fees/june` aur `fees/june-2` maujood hain. `june` save karne par `june`, `june-2` aur `june-3` poochhe jaate hain, aur `fees/june-3` likha jaata hai. Phir program `fees/june-2` delete karta hai. `june` ka agla save phir `fees/june-2` likhta hai.

**Kyun ye example?** Beech ki khaali jagah bharti hai, aur ye sirf drive jaan sakti hai.

### Brute force

Class jaisi hai usi mein khaali naam ki khoj jod do. Phir tay karna padega ki ending kahan lagegi aur number wali file ke backup ka naam kya hoga. Ye sawaal kisi caller ke hain hi nahi.

### Optimal

Pehle pakki values rakho: khaali header kuch nahi jodta, ek copy matlab seedha write, backup nahi matlab code nahi. Aath options gaayab. Ab naya niyam do lines ka loop hai: jab tak files rakhni hain aur drive par ye path hai, agla number lo.

```text
  Program
    |  FileSaver(drive)
    |  FileSaver(drive, folder)
    |  FileSaver(drive, folder, replace)
    v
  FileSaver ----------> «interface» Drive
  folder = "docs"       has(path)
  replace = true        write(path, text)
  save(name, text)             ^
                               |
                      MemoryDrive (the program's)
```

## Code likho

Ek `FileSaver` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a save, k names tried hai aur extra space O(1) hai.

Aam galti: Saver ke andar har naam ke saves ginna. Ye tabhi tak sahi hai jab tak ek hi saver kaam kare aur koi kuch delete na kare.

**Har option ek vaada hai jo nibhana padta hai, isliye wahi vaade karo jo kisi ne maange.**
