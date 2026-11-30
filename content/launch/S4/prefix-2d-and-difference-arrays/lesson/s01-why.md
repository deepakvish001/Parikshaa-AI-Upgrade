A tea estate in Assam is split into blocks, in rows and columns. Every evening the manager writes down the kg of leaves picked in each block. Then the questions start. "How much came from rows 2 to 3 and columns 2 to 4?" Each question asks for the total of a **rectangle** inside a grid.

The last chapter answered such questions on a line of numbers: a prefix array gave any range sum with 1 subtraction. This chapter takes that idea to a grid. With a **2D prefix sum**, the total of any rectangle comes from 4 cells of a table, in O(1) time.

There is a second kind of question too. A bus picks up a group at stop 2 and drops it after stop 6. Another group rides from stop 1 to stop 3. After many groups, how many people were on the bus at each stop? Now the job is to **add** a value to a whole range, again and again. A **difference array** does each such update in O(1), and 1 pass at the end gives every final value.

This chapter builds both tools, in 1D and 2D, and shows when to use which. Every program is in C++ and in Java.
