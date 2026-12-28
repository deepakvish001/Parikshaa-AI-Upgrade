A district has `n` clinics. Last week clinic $i$ saw $w_i$ patients, and a share $r_i$ of its patients had fever. The numbers $w_i$ are plain counts: they do **not** add up to 1.

Every patient of the week has one card in a common box, and each card is equally likely to be drawn. Two things are wanted:

1. the **overall rate**: the chance that the drawn card is of a patient with fever;
2. for each clinic, its **share of the fevers**: the chance that the card comes from clinic $i$, given that it is of a patient with fever.

**Write `fever_shares(patients, rates)`.** `patients` is a 1-D integer array with the counts $w_i$ and `rates` a 1-D float array with the rates $r_i$, from 0 to 1. Return the overall rate and a 1-D float array of `n` shares, in the order of the clinics.

A clinic may have 0 patients; its share is then 0. At least one clinic has a patient. If **no** patient has fever, the overall rate is 0, and by our rule every share is `0.0`. Do not change the inputs.

The product $w_i r_i$ need not be a whole number, because the rates are rounded. Use it as it is.

The program around your function reads the cases and prints the results.
