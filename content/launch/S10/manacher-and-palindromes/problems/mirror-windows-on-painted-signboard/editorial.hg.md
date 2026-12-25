## Samasya

**Wo rectangles gino jinki har row dono taraf se same padhi jaati hai.**

```text
Input   Output
2 3     14
aab
aaa
```

`aab` me mirror pieces teen akele letters aur `aa` hain. `aaa` me chhe hain. Dono rows me `a`, `aa`, `a` aur aakhri akela cell common hai, jisse do rows wali 4 windows banti hain.

## Samasya samjho

- Window padosi rows aur padosi columns chunti hai.
- Sirf rows padhi jaati hain; columns se fark nahi padta.
- Akela cell hamesha gina jaata hai.

> **Note:** Cells `h · w` hain aur ye product chhota hai, par ek side akeli 200000 tak lambi ho sakti hai.

## Hal tak pahuncho

### Example 1: ek dent wala board

Rows `aaa`, `aba`, `aaa` lo. Beech wale column par rows widths 1 aur 3 deti hain, yaani har ek 2 choices. Column 1 aur 2 ke beech wali line par rows 1, 0 aur 1 choices deti hain, to wahan koi window beech wali row paar nahi karti.

**Kyun ye example?** Alag letter wali ek row har us window ki choices kaat deti hai jisme wo aati hai.

### Brute force

Rows ki saari ranges aur columns ki saari ranges lo aur har row check karo. Ye ek side ke square aur doosri ke cube se badhta hai, bahut slow.

### Optimal

Safe window ki har row ki beech wali line same hoti hai, kisi column par ya do columns ke beech. Aisi ek line par row ki valid widths uski sabse badi width tak same parity wali saari widths hain, maan lo `v` choices. Rows ke stretch ki choices uske sabse chhote `v` jitni hain. To har beech wali line par saare stretches ke minimum ka sum chahiye. Saari rows ke radii mirror trick se O(h · w) me aate hain. Badhte values ka stack current row par khatam hone wale stretches ke minimum ka sum rakhta hai.

## Code likho

Input padho, `mirrorWindows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mirror-windows-on-painted-sign-run]]

Time complexity O(h · w) hai aur extra space O(h · w) hai.

Aam galti: sirf columns wali beech lines dekhna, jisse even width ki saari windows chhoot jaati hain.

**Jo sab rows me common hai use fix karo, phir har row se sirf ek number bachta hai.**
