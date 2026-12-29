**Write `total_weight(weights)`. `weights` is a Series of text. Return two things: the sum of the good entries and the number of bad entries.**

A **good entry** is a plain number: digits, maybe with a dot and more digits, maybe with a minus sign in front. Examples: `25`, `7.5`, `-2.25`.

Every other entry is **bad**, for example `12kg`, `five`, `1,200`, `7-8` or `NA`. A bad entry must not be repaired or guessed.
