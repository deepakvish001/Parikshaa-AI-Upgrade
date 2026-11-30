Shivaji Nagar ground par Diwali mela hai. Wahan `n` stalls ki ek row hai, left se number `0` se `n − 1` tak. Har stall ko ek rang ki canopy milti hai. Meena di mela chalati hain, aur unke paas `c` rangon ka kapda hai. Har rang ek capital letter hai, jaise laal ke liye `R` ya peele ke liye `Y`.

Kuch stall waalon ne apna kapda pehle hi khareed liya hai. Unka stall **pre-coloured** hai aur wahi rang rakhta hai. Baaki stalls free hain aur `?` se dikhaye gaye hain.

**Niyam.** Do bagal-bagal ke stalls ka rang same nahi ho sakta. Jo stalls padosi nahi hain, unka rang same ho sakta hai.

**Kram.** Meena di ne rang apne kram me likhe hain, aur har jagah wahi kram chalta hai, alphabet nahi. Pehle stall `0` rango, phir stall `1`, aur aise hi aage. Free stall par rang unke kram me try karo. Pre-coloured stall par sirf uska apna rang ho sakta hai. Har baar jab saare `n` stalls rang jaate hain, wo ek colouring hai.

Jaise, rang `G R` isi kram me lo, aur 3 free stalls. 2 colourings ye hain:

1. `GRG`
2. `RGR`

Ab beech wala stall pre-coloured kar do: `?R?`. Tab stall `0` `R` nahi ho sakta, to sirf `GRG` bachta hai.

**Har colouring isi kram me print karo, har line par ek, `n` letters ki string ki tarah. Phir colourings ki ginti print karo.** Agar koi colouring mumkin nahi, to sirf `0` print karo.

Ise ek recursive function `paintFrom(pos, colours, pattern, cur, lines)` se likho (Python aur C me: `paint_from`; starter tumhari language ke exact parameters dikhata hai). `cur` me stalls `0` se `pos − 1` tak ke rang hain. Function stall `pos` par har allowed rang diye gaye kram me try karta hai. Agar rang stall `pos − 1` ke rang jaisa hai, to use **turant chhod deta hai**. Warna rang ko `cur` me daalta hai, `pos + 1` ke liye khud ko call karta hai, aur phir rang wapas hata deta hai. Jab saare stalls rang jaate hain, wo `cur` ko `lines` me jodta hai. Ye lautata hai ki usne kitni colourings list ki.
