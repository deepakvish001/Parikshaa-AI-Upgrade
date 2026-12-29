Rangi hui deewar ko kam se kam pieces me baanto, har ek ke saath us par lage colour numbers ka sum. Deewar ko baayen sire se metre me naapte hain. `n` strokes hain, aur stroke `i` point `start` se point `end` tak colour number `colour` lagata hai. Saare colour numbers **alag** hain.

Jahan strokes ek doosre par chadhte hain, wahan rang mil jaate hain, jise colour numbers ke **sum** se dikhate hain.

**Rangi deewar ko kam se kam pieces me batao.** Piece `(left, right, sum)` hai: `left` se `right` tak har point par strokes ka wahi set hai, aur `sum` unke colour numbers ka total. Jahan koi bhi stroke shuru ya khatam ho, wahan naya piece **zaroor** shuru hota hai, chahe sum same hi rahe. Bina rang wale hisse list nahi hote. Pieces baayen se daayen aate hain.

Stroke `[start, end)` cover karta hai: jo strokes sirf ek point par chhute hain wo mix nahi hote.

Function `paintPieces(strokes)` likho (Python aur C me: `paint_pieces`) jo pieces lautaye.
