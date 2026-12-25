Raju painter ek bahut lambi deewar par kaam karta hai. Deewar ko baayen sire se metre me naapte hain. Wo `n` strokes lagata hai. Stroke `i` deewar ko point `start` se point `end` tak colour number `colour` se rangta hai. Saare colour numbers **alag** hain.

Jahan strokes ek doosre par chadhte hain, wahan rang mil jaate hain, aur mile hue paint ko colour numbers ke **sum** se dikhate hain.

**Rangi hui deewar ko kam se kam pieces me batao.** Ek piece `(left, right, sum)` hai: `left` se `right` tak har point par strokes ka wahi set hai, aur `sum` unke colour numbers ka total hai. Jahan koi bhi stroke shuru ya khatam ho, wahan naya piece **zaroor** shuru hota hai, chahe sum same hi rahe. Bina rang wale hisse list nahi karte. Pieces baayen se daayen aate hain.

Stroke `[start, end)` ko cover karta hai: jo do strokes sirf ek point par chhute hain wo mix nahi hote.

Function `paintPieces(strokes)` likho (Python aur C me: `paint_pieces`) jo pieces lautaye.
