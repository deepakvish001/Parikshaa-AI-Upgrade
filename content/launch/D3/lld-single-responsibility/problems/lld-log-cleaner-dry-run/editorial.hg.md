## Samasya

**Chunna, hatana aur report karna alag classes mein rakho, taaki dry run mein sirf remover alag ho.**

```text
Input           Output
7               a b c
rule 30 1       b a
file a 100 40   removed 2 freed 130 failed -
file b 30 90
file c 5 35
files
choose
dry
```

Age ke kram mein files `b`, `a`, `c` hain. End se ek file rakhi jaati hai, aur baaki dono kam se kam 30 din purani hain. Dry remover do baar `true` bolta hai, isliye 100 aur 30 judte hain.

## Samasya samjho

- Chooser ek sawaal ka jawab deta hai. Wo na disk badalta hai na list.
- Remover khatarnaak kaam karta hai, ek baar mein ek file, aur batata hai kya hua.
- Report ek hi run ki hoti hai aur sirf wahi jodti hai jo use bataya jaaye.

> **Note:** Dry run sach bolta hai kyunki wo usi raaste par chalta hai jis par asli run.

## Hal tak pahuncho

### Example 1: dukaan ke computer ke purane backup

Rule: 10 din, keep 1. Files: `mon` 12 din, `tue` 11 din, `wed` 10 din. Kram mein wo `mon`, `tue`, `wed` hain. `wed` kaafi purani hai phir bhi rakhi jaati hai. `tue` locked ho to ek file hatti hai aur `tue` failed mein aati hai.

**Kyun ye example?** Isme dikhta hai ki keep poori list ko dekhta hai, aur ek fail hone se run khatam nahi hota.

### Brute force

Loop rehne do aur `dry` flag jodo. Ab ek hi method mein age ka niyam, delete, ginti aur har kadam se pehle ek `if` hai. Age ke niyam ke test ko bhi disk chahiye, aur ek bhoola hua `if` dry run mein files mita deta hai.

### Optimal

`LogChooser` copy sort karta hai, sabse nayi files kaatta hai aur age se filter karta hai. `LogCleaner` nayi report banata hai, har file remover ko deta hai aur jawab likhta hai. `DryRemover` ek line ka hai. Cleaner ko pata bhi nahi ki uske paas kaunsa remover hai, isliye dono run kabhi alag nahi ho sakte.

```text
  LogChooser <------- LogCleaner -------> CleanReport
  choose(files)  has  run(files,   makes  text
                         remover)
                           |
                           v uses
                       «interface»
                         Remover
                       remove(file)
                        ^       ^
                        |       |
               DryRemover     DiskRemover (the program's)
```

## Code likho

Ek `LogCleaner` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f log f) for a run, f files hai aur extra space O(f) hai.

Aam galti: Report ko jawabon se nahi, plan se likhna. Pehli locked file tak sab sahi dikhta hai, phir report wo jagah ginti hai jo kisi ne khaali nahi ki.

**Tay karna aur karna alag rakho, rehearsal muft mein mil jaati hai.**
