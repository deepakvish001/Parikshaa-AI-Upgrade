Read all phone numbers in a cell, and write each one as `+91` and ten digits.

A chain of medicine shops wants to send refill reminders. Its phone column has cells like `098290-12345`, `+91 98290 12345` and `2345678 ext 12`, often with two numbers in one.

**Write `read_phones(cell, std)`.** `std` is the shop's area code without the zero, for example `141`. Split the cell at every `/`, `,` and `;`. For each piece, in order:

1. If it ends with `ext`, `extn` or `x` and then 1 to 5 digits, cut those digits off: they are the extension. Capital letters, a dot after the word and spaces do not matter.
2. In the rest only the digits count, and whether there is a `+`. Ignore brackets, hyphens and words such as `Mob`.
3. Drop the country code. With a `+` the digits must begin with `91`; without one, digits that begin with `00` must begin with `0091`. If they do not, leave the piece out. With neither sign, `91` in front is the country code only if there are **more than ten** digits.
4. Then drop one `0` in front, if there is one.
5. Ten digits, the first not `0`, are a full number. If steps 3 and 4 dropped nothing, and `std` and the digits together have ten digits, it is a local number: put `std` in front.
6. Leave every other piece out.

**Return a list of dicts:** `number`, which is `+91` and the ten digits, and `ext`, the extension as text or `None`. If a number comes again, keep only its first place.
