A chain of medicine shops wants to send refill reminders. The phone column was typed by many hands: `098290-12345`, `+91 98290 12345`, `2345678 ext 12`, and often two numbers in one cell. The first test run called a stranger in Singapore, and it lost every patient whose mobile number begins with `91`.

**Write `read_phones(cell, std)`.** `std` is the shop's own area code without the zero, for example `141`. Split the cell at every `/`, `,` and `;`. Then for each piece, in order:

1. If the piece ends with `ext`, `extn` or `x` and then 1 to 5 digits, those digits are the extension: cut them off. Capital letters, a dot after the word and spaces do not matter.
2. In the rest only the digits count, and whether there is a `+`. Brackets, hyphens and words such as `Mob` do not.
3. Country code. If there is a `+`, the digits must begin with `91`; if there is none but they begin with `00`, they must begin with `0091`. Otherwise it is another country: leave the piece out. With neither sign, `91` in front is the country code only when there are **more than ten** digits. Drop the country code.
4. If a `0` is in front now, drop that one zero.
5. Exactly ten digits, the first not `0`, are a full number.
6. If steps 3 and 4 dropped nothing, and `std` and the digits together have ten digits, it is a local number: put `std` in front.
7. Leave every other piece out.

Return a list of dicts: `number`, which is `+91` and the ten digits, and `ext`, the extension as text or `None`. If a number comes again, keep only its first place.
