## Samasya

**Do bol ko do layouts me print karo: space ke saath aur hyphen ke saath.**

```text
Input     Output
dha tin   dha tin dha
          dha-tin
```

Bol dha aur tin hain. Line 1 me pehla, doosra aur phir pehla. Line 2 me dono bol, beech me hyphen.

## Samasya samjho

- Har bol small letters ka ek word hai.
- Line 1 me teen words aur do spaces hain.
- Line 2 me do words aur ek hyphen hai.

> **Note:** Hyphen se pehle ya baad me space mat chhodo.

## Hal tak pahuncho

### Example 1: bol ta aur ke

Maan lo input `ta ke` hai. Line 1 ke liye pehla bol, space, doosra bol, space aur phir pehla bol likhte hain. Isse `ta ke ta` banta hai. Line 2 ke liye `ta`, hyphen aur `ke` likhte hain, jisse `ta-ke` banta hai.

**Kyun ye example?** Dono lines me wahi do words hain, to dikhta hai ki sirf kram aur separator badalte hain.

### Brute force

Words ko ek ek tukda karke nayi string me jodo, beech me space ya hyphen daalo, aur poori string print karo. Seedha aur safe hai.

### Optimal

Har output line ek print hai. Variables bina quotes ke lo aur separators quoted hisse me rakho. Python me f-string achha kaam karti hai, C++ me pieces ko `<<` se jodte ho, C me `printf` ke format me likhte ho, aur Java aur JavaScript me ek string me jod sakte ho.

## Code likho

Input pehle se padha hua hai. Baaki program comment ki jagah likho.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tabla-practice-beat-lines-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: Python me dono bol comma ke saath print karke hyphen ki umeed karna. Comma se space aata hai. Hyphen khud likhna padta hai.

**Separator bhi output ka hissa hai, to use bilkul sahi likho.**
