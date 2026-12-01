## Samasya

**Sunil ka mandi bill ek spreadsheet me jaata hai, aur spreadsheet har tab par naya column banati hai. Ek fixed header aur values ki ek row chhapo, columns ke beech asli tab characters ke saath.**

```text
Input:  Onion 12 450
Output: Item<TAB>Qty<TAB>Price
        Onion<TAB>12<TAB>450
```

Yahan `<TAB>` ka matlab ek tab character hai. Page par tab dikhta nahi, isliye hum use aise likhte hain.

## Samasya samjho

Ye sawaal ek aise character ke baare me hai jo dikhta nahi. Yahi ise tricky banata hai.

> **Note:** Tab **ek** character hai. Screen par ye agle column tak koodta hai, isliye 2, 4 ya 8 space jaisa dikh sakta hai. Judge ke liye tab aur space utne hi alag hain jitne `a` aur `b`.

**Input.** Ek line: item ka naam, quantity aur price. Starter ne inhe pehle hi `item`, `qty` aur `price` me padh liya hai.

- Kya item ke naam me space ho sakta hai? **Nahi.** Ye 1 se 12 letters ka ek shabd hai.
- Kya item kisi bhi case me ho sakta hai, jaise `kAJU`? **Haan.** Hum ise waisa hi chhaapte hain jaisa type hua.
- Numbers kitne bade ho sakte hain? Quantity zyada se zyada 99 aur price zyada se zyada 10000 hai. Dono aaram se `int` me aa jaate hain.

**Output.** Bilkul 2 line.

1. Line 1: `Item`, ek tab, `Qty`, ek tab, `Price`. Ye line har test me same hai.
2. Line 2: item ka naam, ek tab, quantity, ek tab, price.

Har line me bilkul 2 tab hain, aur kahin bhi space nahi. Tab ke bagal me space ho to spreadsheet cell `Onion ` padhegi, ek extra space ke saath, aur judge ko bhi wo extra character dikhega.

**Process.** Hum kuch calculate nahi karte. Hum bas values ke beech tab rakhte hain. Code me tab quotes ke andar `\t` likha jaata hai. Backslash aur `t` milkar ek character banate hain, bilkul jaise `\n` ek newline banata hai.

Pehla plan:

```text
READ item, qty, price          (already done by the starter)
PRINT "Item" TAB "Qty" TAB "Price", newline
PRINT item TAB qty TAB price, newline
```

## Hal tak pahuncho

**Udaharan 1:** `Onion 12 450` → `Item<TAB>Qty<TAB>Price` aur `Onion<TAB>12<TAB>450`

Kyun ye example? Ye pehla sample hai aur poori shakal dikhata hai: ek fixed header, phir 2 tab wali ek row.

**Udaharan 2:** `Garlic 3 1200` → wahi header aur `Garlic<TAB>3<TAB>1200`

Kyun ye example? Values ki lambai badalti hai, par tabs ki ginti nahi. Tab "line up karne jitne space" nahi hai. Ye hamesha bilkul ek character hai.

**Udaharan 3:** `Rice 1 23` → wahi header aur `Rice<TAB>1<TAB>23`

Kyun ye example? Agar doosra tab bhool gaye, to `Rice<TAB>123` chhapega. Ye bhi number jaisa dikhta hai, isliye aankh se ye galti chhoot jaati hai. Judge se nahi chhoot-ti.

**Udaharan 4:** `Item 1 1` → wahi header aur `Item<TAB>1<TAB>1`

Kyun ye example? Item ka naam header ke ek shabd jaisa hai. Ye yaad dilata hai ki line 1 fixed text hai aur line 2 variables se aati hai.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Line 1 kabhi nahi badalti, isliye ise statement se ek string ki tarah copy kar sakte ho: `"Item\tQty\tPrice"`.
- Line 2 me 3 values hain, isliye bilkul 2 tab chahiye, har jode ke beech ek.
- Ek line me tabs ki ginti hamesha columns ki ginti minus 1 hoti hai.

### Brute force

Har line ko cells ki list socho. Line 1 ke cells `Item`, `Qty`, `Price` hain. Line 2 ke cells 3 values hain. Line ko cell-by-cell banao: pehle cell ko chhod kar har cell se pehle ek tab character jodo. Phir line chhaapo.

```text
FOR each cells in [["Item","Qty","Price"], [item, qty, price]]:
    line ← empty
    FOR i from 0 to 2:
        IF i > 0: add TAB to line
        add cells[i] to line
    PRINT line
```

Ye kitne bhi columns ke liye kaam karta hai, aur ye idea aage ke liye yaad rakhne layak hai. 3 fixed columns ke liye ye zaroorat se zyada hai.

### Optimal

Bas tab wahan likho jahan wo aate hain. C++ me: `cout << item << "\t" << qty << "\t" << price << "\n";`. Java me: `System.out.println(item + "\t" + qty + "\t" + price);`. Header ek fixed string hai jiske andar 2 `\t` hain.

```text
PRINT "Item\tQty\tPrice"
PRINT item + "\t" + qty + "\t" + price
```

**Ek galat raasta.** Aap screen par expected output dekhte ho, ek chauda gap dikhta hai, aur aap 4 space type kar dete ho: `"Item    Qty    Price"`. Aapki screen par dono output ek jaise dikhte hain. Judge character-by-character milaata hai, jahan tab hona chahiye wahan space paata hai, aur Wrong Answer kehta hai. **Seekh: statement tab kahe to `\t` type karo. Space gin kar tab copy karne ki koshish kabhi mat karo.**

**Ek aur galat raasta.** Header me `\t` hai, par row `item + " " + qty + " " + price` likhi hai. Aadha bill sahi hai aur aadha nahi. Spreadsheet me poori row ek hi cell me chali jaati hai.

> **Note:** Agar pakka nahi pata ki program ne kya chhapa, to line ke har character ke baare me socho. Tab ka code 9 hai aur space ka code 32. Ye alag characters hain.

## Code likho

Submit se pehle checklist:

- Kya line 1 bilkul `Item`, tab, `Qty`, tab, `Price` hai, pehle letter capital ke saath?
- Kya maine `\t` use kiya, space nahi?
- Kya har line me bilkul 2 tab hain?
- Kya kisi tab ke pehle ya baad koi space nahi hai?
- Kya line 2 me maine variables use kiye, sample values nahi?

[[code-tabs]]

> **Note:** C me `printf("%s\t%d\t%d\n", item, qty, price)` poori row ek call me chhaap deta hai. Format string ke andar `\t` bilkul `\n` ki tarah kaam karta hai.

## Jaancho aur seekho

Chalo sample `Onion 12 450` par code ka dry run karte hain.

[[visual:bill-dry-run]]

| Kadam | item | qty | price | row |
|---|---|---|---|---|
| read | `Onion` | 12 | 450 | – |
| header | `Onion` | 12 | 450 | – |
| row | `Onion` | 12 | 450 | `Onion<TAB>12<TAB>450` |
| print | `Onion` | 12 | 450 | header ke baad chhapi |

**Time complexity (samay) kya hai?** O(L), jahan L item ke naam ki lambai hai (zyada se zyada 12). Har line ka baaki hissa kuch fixed characters hain.

**Space complexity kya hai?** Row ko ek string banao to O(L), ya tukde ek-ek karke chhaapo to O(1) extra.

**Dilchasp observations.**

- Tabs ki wajah se hi files spreadsheet me paste hokar saaf columns me baith jaati hain. Asli programs inhe hamesha chhaapte hain.
- Chhoota hua tab aksar dikhta hi nahi, kyunki uske bagal ki values theek lagti hain. Sirf dhyaan se padhna, ya judge, use pakadta hai.
- `\t` aur `\n` jaise escape sequences me aap 2 keys dabate ho, par output me 1 character aata hai.

**Aam galtiyan.**

- Tab ki jagah space.
- Ek tab chhoot jaana, jisse do values chipak jaati hain.
- Tab ke bagal me space, jaise `"\t "`.
- Header ke shabd galat case me, jaise `item` ya `QTY`.
- Variables ki jagah sample values chhapna.

**Related sawaal.** Agar separators abhi naye lagte hain to `date-three-formats` par wapas jao. Phir `pipe-row-record` try karo, jahan columns tab ki jagah `|` aur exact space se bante hain.

**Interview follow-up.** Agar bill me kai rows hon, har item ki ek? Header ek hi line rehta hai, aur har row tab ke saath isi tarah chhapti hai. S1 me loops seekhne ke baad aap kai rows chhapoge.

**Tab ek character hai jo dikhta nahi, isliye `\t` type karo aur space kabhi mat gino.**
