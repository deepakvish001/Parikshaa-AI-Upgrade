Read a text file of mess bills into a DataFrame.

The first line is the heading `token;name;amount`, and every next line is one student. The values are separated by `;`, not by a comma.

A token is a code, not a number: `007` and `7` are two different tokens, so **the zeros at the front must stay**.

**Write the function `read_bill(text)`.** It gets the whole file as one string and **returns a DataFrame** with the columns `token`, `name`, `amount`, in the file's order. `token` must hold text and `amount` must hold integers.

The program around it prints the number of rows, the total amount and all the tokens.
