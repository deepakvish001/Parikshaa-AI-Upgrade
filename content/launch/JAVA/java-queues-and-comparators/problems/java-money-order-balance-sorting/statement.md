A post office runs savings accounts. Each account has an `id` and a `balance`. A balance can be negative (money owed) and can be **very large** either way, up to the limits of `int`.

The postmaster wants the ledger **from the lowest balance to the highest**. Accounts with equal balance go by **smaller `id` first**.

**Write the method `static Comparator<Account> byBalance()`** in the class `Ledger`. `Account` has the `int` fields `id` and `balance`.

The program around it is written for you. It reads the accounts, sorts them with your comparator and prints the ids. It also uses your comparator to print the account that comes first and the one that comes last.
